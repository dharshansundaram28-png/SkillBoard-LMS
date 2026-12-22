import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyCourses } from "../../store/courseSlice";
import CourseCard from "../../components/CourseCard";

const InstructorDashboard = () => {
  const dispatch = useDispatch();
  const { myCourses, loading, error } = useSelector((state) => state.courses);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchMyCourses());
  }, [dispatch]);

  const total = myCourses.length;
  const approved = myCourses.filter((c) => c.status === "approved").length;
  const pending = myCourses.filter((c) => c.status === "pending").length;
  const rejected = myCourses.filter((c) => c.status === "rejected").length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Instructor Dashboard
          </h1>
          <p className="text-sm text-slate-600">
            Welcome back{user?.name ? `, ${user.name}` : ""}. Manage your courses
            and approval status.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/instructor/courses"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            My Courses
          </Link>
          <Link
            to="/instructor/courses/new"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            + Create Course
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Total Courses</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{total}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-emerald-700">Approved</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">{approved}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-amber-700">Pending</p>
          <p className="mt-1 text-2xl font-bold text-amber-700">{pending}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-rose-700">Rejected</p>
          <p className="mt-1 text-2xl font-bold text-rose-700">{rejected}</p>
        </div>
      </div>

      {/* Recent Courses */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Courses
          </h2>
          <Link
            to="/instructor/courses"
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            View all
          </Link>
        </div>

        {loading && <p className="text-sm text-slate-500">Loading courses...</p>}
        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        {!loading && myCourses.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
            <p className="text-sm text-slate-600">
              No courses created yet. Start by creating your first course.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {myCourses.slice(0, 6).map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                showStatus
                to={`/instructor/courses/${course._id}/edit`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorDashboard;