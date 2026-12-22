const Course = require("../models/Course.js");
const cloudinary =  require("../config/cloudinary.js");

const uploadBufferToCloudinary = (buffer, folder, resourceType = "image") =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: resourceType },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });

// POST /api/courses (instructor)
 const createCourse = async (req, res, next) => {
  try {
    const { title, description, category, price } = req.body;
    let thumbnail = { url: "", publicId: "" };

    if (req.file) {
      const uploaded = await uploadBufferToCloudinary(
        req.file.buffer,
        "skillbridge/thumbnails",
        "image"
      );
      thumbnail = {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
      };
    }

    const course = await Course.create({
      title,
      description,
      category,
      price: Number(price ?? 0),
      thumbnail,
      instructor: req.user._id,
      status: "pending",
    });

    res.status(201).json(course);
  } catch (err) {
    console.log(err.message);
    
    next(err);
  }
};

// GET /api/courses (public / student -> approved only)
 const getApprovedCourses = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = { status: "approved" };

    if (category && category !== "all") {
      filter.category = category;
    }
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const courses = await Course.find(filter)
      .populate("instructor", "name email")
      .sort({ createdAt: -1 });

    res.json(courses);
  } catch (err) {
    next(err);
  }
};

// GET /api/courses/my (instructor -> own courses)
 const getMyCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ instructor: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(courses);
  } catch (err) {
    next(err);
  }
};

// GET /api/courses/:id
 const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate(
      "instructor",
      "name email"
    );
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }
    res.json(course);
  } catch (err) {
    next(err);
  }
};

// PUT /api/courses/:id (owner instructor only)
 const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    if (course.instructor.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not authorized to update this course");
    }

    const { title, description, category, price } = req.body;
    if (title !== undefined) course.title = title;
    if (description !== undefined) course.description = description;
    if (category !== undefined) course.category = category;
    if (price !== undefined) course.price = Number(price);

    if (req.file) {
      if (course.thumbnail?.publicId) {
        await cloudinary.uploader.destroy(course.thumbnail.publicId);
      }
      const uploaded = await uploadBufferToCloudinary(
        req.file.buffer,
        "skillbridge/thumbnails",
        "image"
      );
      course.thumbnail = {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
      };
    }

    course.status = "pending";

    const updated = await course.save();
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/courses/:id (owner instructor only)
 const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    if (course.instructor.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not authorized to delete this course");
    }

    if (course.thumbnail?.publicId) {
      await cloudinary.uploader.destroy(course.thumbnail.publicId);
    }

    await course.deleteOne();
    res.json({ message: "Course deleted successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = { createCourse,
  getApprovedCourses,
  getMyCourses,
  getCourseById,
  updateCourse,
  deleteCourse }