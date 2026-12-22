import { Link } from "react-router-dom";

const FALLBACK_THUMBNAIL =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
      <rect width="640" height="360" fill="#1e293b"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="24">
        SkillBridge Course
      </text>
    </svg>`
  );

const STATUS_STYLES = {
  approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  rejected: "bg-rose-100 text-rose-800 border-rose-200",
};

const CourseCard = ({
  course,
  showStatus = false,
  actions = null,
  to = null,
}) => {
  const thumbSrc = course?.thumbnail?.url || FALLBACK_THUMBNAIL;
  const priceLabel =
    Number(course?.price) > 0 ? `₹${course.price}` : "Free";
  const instructorName =
    typeof course?.instructor === "object"
      ? course.instructor?.name
      : "Instructor";
  const statusKey = (course?.status || "pending").toLowerCase();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md flex flex-col">
      <div className="relative h-44 w-full bg-slate-900">
        <img
          src={thumbSrc}
          alt={course?.title || "Course thumbnail"}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_THUMBNAIL;
          }}
          className="h-full w-full object-cover"
        />
        {showStatus && (
          <span
            className={`absolute top-3 right-3 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
              STATUS_STYLES[statusKey] || STATUS_STYLES.pending
            }`}
          >
            {course?.status || "pending"}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-medium text-indigo-600">
            {course?.category || "General"}
          </span>
          <span className="font-semibold text-slate-900">{priceLabel}</span>
        </div>

        <h3 className="line-clamp-1 text-base font-bold text-slate-900">
          {course?.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-600">
          {course?.description}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-100">
          <span className="truncate text-xs text-slate-500">
            {instructorName}
          </span>

          {to ? (
            <Link
              to={to}
              className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Edit
            </Link>
          ) : null}
        </div>

        {actions ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default CourseCard;