import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, resetAuthStatus } from "../../store/authSlice";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isSuccess && user) {
      const target =
        user.role === "instructor"
          ? "/instructor/dashboard"
          : "/student/dashboard";
      navigate(target, { replace: true });
      dispatch(resetAuthStatus());
    }
  }, [isSuccess, user, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser(formData));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold">Create SkillBridge Account</h1>

        {isError && (
          <p className="text-sm text-red-400 bg-red-950/50 border border-red-800 rounded p-2">
            {message}
          </p>
        )}

        <div>
          <label className="block text-sm mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded bg-slate-800 border border-slate-700 px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded bg-slate-800 border border-slate-700 px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Password</label>
          <input
            type="password"
            name="password"
            minLength={6}
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full rounded bg-slate-800 border border-slate-700 px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full rounded bg-slate-800 border border-slate-700 px-3 py-2"
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2 rounded bg-indigo-600 hover:bg-indigo-500 font-medium disabled:opacity-60"
        >
          {isLoading ? "Creating account..." : "Register"}
        </button>

        <p className="text-sm text-slate-400 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-400 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;