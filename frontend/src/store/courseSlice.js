import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import courseService from "../services/courseServices";

const getErrorMessage = (err, fallback) =>
  err.response?.data?.message || err.message || fallback;

export const fetchApprovedCourses = createAsyncThunk(
  "courses/fetchApproved",
  async (params, thunkAPI) => {
    try {
      return await courseService.getApprovedCourses(params);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err, "Failed to load courses")
      );
    }
  }
);

export const fetchCourseById = createAsyncThunk(
  "courses/fetchById",
  async (id, thunkAPI) => {
    try {
      return await courseService.getCourseById(id);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err, "Failed to load course")
      );
    }
  }
);

export const fetchMyCourses = createAsyncThunk(
  "courses/fetchMy",
  async (_, thunkAPI) => {
    try {
      return await courseService.getMyCourses();
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err, "Failed to load your courses")
      );
    }
  }
);

export const createCourse = createAsyncThunk(
  "courses/create",
  async (formData, thunkAPI) => {
    try {
      return await courseService.createCourse(formData);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err, "Failed to create course")
      );
    }
  }
);

export const updateCourse = createAsyncThunk(
  "courses/update",
  async ({ id, formData }, thunkAPI) => {
    try {
      return await courseService.updateCourse(id, formData);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err, "Failed to update course")
      );
    }
  }
);

export const deleteCourse = createAsyncThunk(
  "courses/delete",
  async (id, thunkAPI) => {
    try {
      await courseService.deleteCourse(id);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err, "Failed to delete course")
      );
    }
  }
);

export const fetchAdminCourses = createAsyncThunk(
  "courses/fetchAdmin",
  async (params, thunkAPI) => {
    try {
      return await courseService.getAdminCourses(params);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err, "Failed to load admin courses")
      );
    }
  }
);

export const updateCourseStatus = createAsyncThunk(
  "courses/updateStatus",
  async ({ id, status }, thunkAPI) => {
    try {
      return await courseService.updateCourseStatus(id, status);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err, "Failed to update course status")
      );
    }
  }
);

const initialState = {
  items: [],
  myCourses: [],
  adminCourses: [],
  currentCourse: null,
  loading: false,
  actionLoading: false,
  error: null,
};

const courseSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    clearCourseError: (state) => {
      state.error = null;
    },
    clearCurrentCourse: (state) => {
      state.currentCourse = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Approved courses
      .addCase(fetchApprovedCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApprovedCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchApprovedCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Single course
      .addCase(fetchCourseById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCourse = action.payload;
      })
      .addCase(fetchCourseById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Instructor courses
      .addCase(fetchMyCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.myCourses = action.payload;
      })
      .addCase(fetchMyCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createCourse.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(createCourse.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.myCourses.unshift(action.payload);
      })
      .addCase(createCourse.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateCourse.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(updateCourse.fulfilled, (state, action) => {
        state.actionLoading = false;
        const idx = state.myCourses.findIndex(
          (c) => c._id === action.payload._id
        );
        if (idx !== -1) state.myCourses[idx] = action.payload;
        state.currentCourse = action.payload;
      })
      .addCase(updateCourse.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteCourse.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.myCourses = state.myCourses.filter(
          (c) => c._id !== action.payload
        );
        state.adminCourses = state.adminCourses.filter(
          (c) => c._id !== action.payload
        );
      })
      .addCase(deleteCourse.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      })

      // Admin courses
      .addCase(fetchAdminCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.adminCourses = action.payload;
      })
      .addCase(fetchAdminCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Admin status update
      .addCase(updateCourseStatus.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(updateCourseStatus.fulfilled, (state, action) => {
        state.actionLoading = false;
        const updated = action.payload.course || action.payload;
        const idx = state.adminCourses.findIndex((c) => c._id === updated._id);
        if (idx !== -1) state.adminCourses[idx] = updated;
      })
      .addCase(updateCourseStatus.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCourseError, clearCurrentCourse } = courseSlice.actions;
export default courseSlice.reducer;