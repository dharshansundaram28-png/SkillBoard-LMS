import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCourseError,
  deleteCourse,
  fetchAdminCourses,
  updateCourseStatus,
} from "../../store/courseSlice";
import CourseCard from "../../components/CourseCard";

const FILTERS = ["all", "pending", "approved", "rejected"];

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { adminCourses, loading, actionLoading, error } = useSelector(
    (state) => state.courses
  );
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const params = statusFilter === "all" ? {} : { status: statusFilter };
    dispatch(fetchAdminCourses(params));
    return () => {
      dispatch(clearCourseError());
    };
  }, [dispatch, statusFilter]);

  const handleStatusChange = (id, status) => {
    dispatch(updateCourseStatus({ id, status }));
  };

  const handleDelete = (id, title) => {
    if (!window.confirm(`Delete course "${title}"?`)) return;
    dispatch(deleteCourse(id));
  };

  const pendingCount = adminCourses.filter(
    (c) => c.status === "pending"
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-sm text-slate-600">
            Review submitted courses, approve or reject them, and moderate
            listings.
          </p>
        </div>

        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800">
          Pending in view: {pendingCount}
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium capitalize transition ${
              statusFilter === tab
                ? "bg-slate-900 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="mt-6 text-sm text-slate-500">Loading courses...</p>
      ) : adminCourses.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-600">
          No courses found for &ldquo;{statusFilter}&rdquo;.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {adminCourses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              showStatus
              actions={
                <>
                  <button
                    type="button"
                    disabled={actionLoading || course.status === "approved"}
                    onClick={() => handleStatusChange(course._id, "approved")}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    disabled={actionLoading || course.status === "rejected"}
                    onClick={() => handleStatusChange(course._id, "rejected")}
                    className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-500 disabled:opacity-50"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleDelete(course._id, course.title)}
                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;