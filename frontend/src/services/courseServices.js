import api from "./api";

const courseService = {
  // Public / Student -> approved courses (with optional search & category)
  getApprovedCourses: async (params = {}) => {
    const res = await api.get("/courses", { params });
    return res.data;
  },

  // Single course details
  getCourseById: async (id) => {
    const res = await api.get(`/courses/${id}`);
    return res.data;
  },

  // Instructor -> own courses
  getMyCourses: async () => {
    const res = await api.get("/courses/my");
    return res.data;  
  },

  // Instructor -> create course (FormData supports optional thumbnail file)
  createCourse: async (formData) => {
    const res = await api.post("/courses", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  // Instructor -> update course
  updateCourse: async (id, formData) => {
    const res = await api.put(`/courses/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  // Instructor -> delete course
  deleteCourse: async (id) => {
    const res = await api.delete(`/courses/${id}`);
    return res.data;
  },

  // Admin -> all courses for moderation
  getAdminCourses: async (params = {}) => {
    const res = await api.get("/admin/courses", { 
      params : params
    });
    return res.data;
  },

  // Admin -> approve / reject course
  updateCourseStatus: async (id, status) => {
    const res = await api.patch(`/admin/courses/${id}/status`, { status });
    return res.data;
  },
};

export default courseService;