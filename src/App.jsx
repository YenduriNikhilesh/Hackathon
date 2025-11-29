import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import { authApi } from "./utils/storageApi";
import Bookings from "./pages/Bookings";
import Resources from "./pages/Resources";



function Protected({ children }) {
  const user = authApi.currentUser();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          
          <Route path="/bookings" element={<Protected><Bookings /></Protected>} />
          <Route path="/resources" element={<Resources />} />
          

          {/* When Resources page is ready, it becomes protected */}
          <Route
            path="/resources"
            element={
              <Protected>
                <div>Resources page (coming next)</div>
              </Protected>
            }
          />
        </Routes>
      </div>
    </>
  );
}
