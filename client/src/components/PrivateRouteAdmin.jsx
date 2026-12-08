import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRouteAdmin({ children }) {
  const token = localStorage.getItem("token");
  const userData = localStorage.getItem("user");

  let user = null;
  try {
    user = userData ? JSON.parse(userData) : null;
  } catch (err) {
    console.error("Lỗi khi parse user từ localStorage:", err);
    return <Navigate to="/login" replace />;
  }

  // Nếu không có token hoặc user không phải admin → redirect về login
  if (!token || !user || user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}
