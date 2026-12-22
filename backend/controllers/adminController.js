const Course = require("../models/Course.js");
const User = require("../models/user.js");
const cloudinary = require("../config/cloudinary.js");

// GET /api/admin/courses?status=pending|approved|rejected
 const getAllCoursesForAdmin = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status && ["pending", "approved", "rejected"].includes(status)) {
      filter.status = status;
    }

    const courses = await Course.find(filter)
      .populate("instructor", "name email role")
      .sort({ createdAt: -1 });

    res.json(courses);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/admin/courses/:id/status
 const updateCourseStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["approved", "rejected", "pending"].includes(status)) {
      res.status(400);
      throw new Error("Invalid status value");
    }

    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    course.status = status;
    const updated = await course.save();
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/courses/:id
 const deleteCourseByAdmin = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    if (course.thumbnail?.publicId) {
      await cloudinary.uploader.destroy(course.thumbnail.publicId);
    }

    await course.deleteOne();
    res.json({ message: "Course deleted by admin" });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/stats
 const getAdminStats = async (req, res, next) => {
  try {
    const [totalUsers, totalCourses, pendingCourses, approvedCourses] =
      await Promise.all([
        User.countDocuments(),
        Course.countDocuments(),
        Course.countDocuments({ status: "pending" }),
        Course.countDocuments({ status: "approved" }),
      ]);

    res.json({
      totalUsers,
      totalCourses,
      pendingCourses,
      approvedCourses,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {  getAllCoursesForAdmin,
  updateCourseStatus,
  deleteCourseByAdmin,
  getAdminStats, }