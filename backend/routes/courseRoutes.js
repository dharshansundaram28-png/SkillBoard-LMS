import express from "express";
import {
  createCourse,
  getApprovedCourses,
  getMyCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";
import { uploadThumbnail } from "../middleware/uploadMiddleware.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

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

export default router;