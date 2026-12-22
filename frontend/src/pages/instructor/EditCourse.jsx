import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCourseError,
  clearCurrentCourse,
  fetchCourseById,
  updateCourse,
} from "../../store/courseSlice";

const CATEGORIES = [
  "Web development",
  "Mobile development",
  "Backend & APIs",
  "Data Science",
  "Cloud & DevOps",
  "AI & ML",
];

const EditCourse = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentCourse, loading, actionLoading, error } = useSelector(
    (state) => state.courses
  );

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Web development",
    price: "0",
  });
  const [thumbnail, setThumbnail] = useState(null);

  useEffect(() => {
    dispatch(fetchCourseById(id));
    return () => {
      dispatch(clearCourseError());
      dispatch(clearCurrentCourse());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (currentCourse) {
      setForm({
        title: currentCourse.title || "",
        description: currentCourse.description || "",
        category: currentCourse.category || "Web development",
        price: String(currentCourse.price ?? 0),
      });
    }
  }, [currentCourse]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("description", form.description.trim());
    formData.append("category", form.category);
    formData.append("price", String(Number(form.price || 0)));
    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    const result = await dispatch(updateCourse({ id, formData }));
    if (updateCourse.fulfilled.match(result)) {
      navigate("/instructor/courses");
    }
  };

  if (loading && !currentCourse) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 text-sm text-slate-500">
        Loading course details...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">Edit Course</h1>
      <p className="mt-1 text-sm text-slate-600">
        Updating a course resets its status to{" "}
        <span className="font-semibold">pending</span> for admin re-review.
      </p>

      {error && (
        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Title
          </label>
          <input
            type="text"
            name="title"
            required
            value={form.title}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            name="description"
            rows={4}
            required
            value={form.description}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Price (INR)
            </label>
            <input
              type="number"
              name="price"
              min="0"
              step="1"
              value={form.price}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Replace Thumbnail (optional)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
            className="mt-1 block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-700 hover:file:bg-slate-200"
          />
          {currentCourse?.thumbnail?.url ? (
            <p className="mt-1 text-xs text-slate-500">
              Current thumbnail is set.
            </p>
          ) : (
            <p className="mt-1 text-xs text-slate-400">
              No thumbnail uploaded yet (fallback placeholder shown on cards).
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate("/instructor/courses")}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={actionLoading}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
          >
            {actionLoading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCourse;