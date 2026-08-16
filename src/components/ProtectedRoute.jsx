import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isAuthenticated = sessionStorage.getItem("coordinatorAuthenticated") === "true";

  if (!isAuthenticated) {
    return <Navigate to="/coordinator" replace />;
  }

  return children;
}
