import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCourseError,
  deleteCourse,
  fetchMyCourses,
} from "../../store/courseSlice";
import CourseCard from "../../components/CourseCard";

const MyCourses = () => {
  const dispatch = useDispatch();
  const { myCourses, loading, actionLoading, error } = useSelector(
    (state) => state.courses
  );

  useEffect(() => {
    dispatch(fetchMyCourses());
    return () => {
      dispatch(clearCourseError());
    };
  }, [dispatch]);

  const handleDelete = async (courseId, title) => {
    const confirmed = window.confirm(
      `Delete "${title}"? This action cannot be undone.`
    );
    if (!confirmed) return;
    dispatch(deleteCourse(courseId));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Courses</h1>
          <p className="text-sm text-slate-600">
            View, edit, or delete the courses you created.
          </p>
        </div>

        <Link
          to="/instructor/courses/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          + Create Course
        </Link>
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="mt-6 text-sm text-slate-500">Loading your courses...</p>
      ) : myCourses.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <p className="text-sm text-slate-600">You haven't created any courses yet.</p>
          <Link
            to="/instructor/courses/new"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Create your first course
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {myCourses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              showStatus
              actions={
                <>
                  <Link
                    to={`/instructor/courses/${course._id}/edit`}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Edit
                  </Link>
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

export default MyCourses;