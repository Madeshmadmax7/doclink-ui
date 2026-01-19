import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";

import PatientReports from "./pages/patient/PatientReports";
import PatientDashboard from "./pages/patient/PatientDashboard";
import MyAppointments from "./pages/patient/MyAppointments";

import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import DoctorLeaves from "./pages/doctor/DoctorLeaves";

import NurseDashboard from "./pages/nurse/NurseDashboard";
import AdminPage from "./pages/admin/AdminPage";
import Profile from "./pages/Profile";

import { AuthProvider, useAuth } from "./context/AuthContext";
import "./App.css";
import WeeklyDoctorCalendar from "./pages/doctor/WeeklyDoctorCalendar";
import PatientNotifications from "./pages/patient/PatientNotification";
import PatientAppointments from "./pages/patient/PatientAppointments";
import Footer from "./components/Footer";

/* ---------- Protected Route ---------- */
function ProtectedRoute({ children, role }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;

  return children;
}

/* ---------- Animated Routes Wrapper ---------- */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>

        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminPage />
            </ProtectedRoute>
          }
        />

        {/* Patient */}
        <Route
          path="/patient"
          element={
            <ProtectedRoute role="PATIENT">
              <PatientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/appointments"
          element={
            <ProtectedRoute role="PATIENT">
              <MyAppointments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/reports"
          element={
            <ProtectedRoute role="PATIENT">
              <PatientReports />
            </ProtectedRoute>
          }
        />

        {/* Doctor */}
        <Route
          path="/doctor/today"
          element={
            <ProtectedRoute role="DOCTOR">
              <DoctorAppointments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/leaves"
          element={
            <ProtectedRoute role="DOCTOR">
              <DoctorLeaves />
            </ProtectedRoute>
          }
        />

        {/* Nurse */}
        <Route
          path="/nurse"
          element={
            <ProtectedRoute role="NURSE">
              <NurseDashboard />
            </ProtectedRoute>
          }
        />

        {/* Common */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/patient/notifications" element={<PatientNotifications />} />
        <Route path="/patient/handle-appointment" element={<PatientAppointments />} />
        <Route
          path="/doctor/calendar"
          element={<WeeklyDoctorCalendar />}
        />

      </Routes>
    </AnimatePresence>
  );
}

/* ---------- App Root ---------- */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <AnimatedRoutes />
        <Footer/>
      </BrowserRouter>
    </AuthProvider>
  );
}
