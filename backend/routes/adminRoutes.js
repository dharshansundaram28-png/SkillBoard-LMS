import express from "express";
import {
  getAllCoursesForAdmin,
  updateCourseStatus,
  deleteCourseByAdmin,
  getAdminStats,
} from "../controllers/adminController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// All admin routes require JWT + admin role
router.use(protect, authorize("admin"));

router.get("/stats", getAdminStats);
router.get("/courses", getAllCoursesForAdmin);
router.patch("/courses/:id/status", updateCourseStatus);
router.delete("/courses/:id", deleteCourseByAdmin);

export default router;