const express = require("express");
const {
  createCourse,
  getApprovedCourses,
  getMyCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController.js");
const { uploadThumbnail } = require("../middleware/uploadMiddleware.js");
const { protect } = require("../middleware/authMiddleware.js");
const { authorize } = require("../middleware/roleMiddleware.js");

const router = express.Router();

// Public / Student routes
router.get("/", getApprovedCourses);

// Instructor routes
router.get("/my", protect, authorize("instructor"), getMyCourses);
router.post(
  "/",
  protect,
  authorize("instructor"),
  uploadThumbnail.single("thumbnail"),
  createCourse
);

// Single course & owner mutations
router.get("/:id", getCourseById);
router.put(
  "/:id",
  protect,
  authorize("instructor"),
  uploadThumbnail.single("thumbnail"),
  updateCourse
);
router.delete("/:id", protect, authorize("instructor"), deleteCourse);

module.exports = router;