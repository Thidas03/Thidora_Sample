import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicInvitation from "./pages/PublicInvitation";
import CoordinatorLogin from "./pages/CoordinatorLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicInvitation />} />
        <Route path="/coordinator" element={<CoordinatorLogin />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        {/* Redirect any other undefined paths back to the invitation homepage */}
        <Route path="*" element={<PublicInvitation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
