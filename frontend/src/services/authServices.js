import api from "./api";

const TOKEN_KEY = "skillbridge_token";
const USER_KEY = "skillbridge_user";

const persistAuth = (data) => {
  const token = data?.token || data?.data?.token;
  const user = data?.user || data?.data?.user || data;

  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
  return { user, token };
};

const register = async (userData) => {
  const response = await api.post("/register", userData);
  return persistAuth(response.data);
};

const login = async (credentials) => {
  const response = await api.post("/login", credentials);
  return persistAuth(response.data);
};

const getMe = async () => {
  const response = await api.get("/me");
  const user = response.data?.user || response.data?.data || response.data;
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
  return user;
};

const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const getStoredToken = () => localStorage.getItem(TOKEN_KEY);

const authService = {
  register,
  login,
  getMe,
  logout,
  getStoredUser,
  getStoredToken,
};

export default authService;