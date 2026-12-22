const express = require("express");
const {
  getAllCoursesForAdmin,
  updateCourseStatus,
  deleteCourseByAdmin,
  getAdminStats,
} = require("../controllers/adminController.js");
const { protect } = require("../middleware/authMiddleware.js");
const { authorize } = require("../middleware/roleMiddleware.js");

const router = express.Router();

// All admin routes require JWT + admin role


router.get("/stats",protect, authorize("admin"), getAdminStats);
router.get("/courses",protect, authorize("admin"),getAllCoursesForAdmin);
router.patch("/courses/:id/status",protect, authorize("admin") ,updateCourseStatus);
router.delete("/courses/:id", protect, authorize("admin"),deleteCourseByAdmin);

module.exports = router;