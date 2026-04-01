import { jwtDecode } from "jwt-decode";

// ✅ GET FULL USER
export const getUser = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
};

// ✅ GET ROLE (IMPORTANT FOR DASHBOARD)
export const getRole = () => {
  const user = getUser();
  return user?.role || null;
};

// ✅ CHECK ADMIN
export const isAdmin = () => {
  return getRole() === "Admin";
};

// ✅ LOGOUT
export const logout = () => {
  localStorage.removeItem("token");
};