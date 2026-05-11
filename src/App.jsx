import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import WardenLayout from "./layouts/WardenLayout";
import StudentLayout from "./layouts/StudentLayout";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import LandingPage from "./pages/LandingPage";
import FeaturesPage from "./pages/FeaturesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminRooms from "./pages/admin/Rooms";
import AdminFees from "./pages/admin/Fees";
import AdminComplaints from "./pages/admin/Complaints";
import AdminNotices from "./pages/admin/Notices";
import AdminDiscipline from "./pages/admin/Discipline";
import AdminWardens from "./pages/admin/Wardens";

// Warden Pages
import WardenDashboard from "./pages/warden/Dashboard";
import WardenAttendance from "./pages/warden/Attendance";
import WardenLeaves from "./pages/warden/Leaves";
import WardenRoomAllocation from "./pages/warden/RoomAllocation";
import WardenComplaints from "./pages/warden/Complaints";
import WardenDiscipline from "./pages/warden/Discipline";
import WardenNotices from "./pages/warden/Notices";
import WardenRoomChanges from "./pages/warden/RoomChanges";

// Student Pages
import StudentDashboard from "./pages/student/Dashboard";
import StudentFees from "./pages/student/Fees";
import StudentLeaves from "./pages/student/Leaves";
import StudentAttendance from "./pages/student/Attendance";
import StudentComplaints from "./pages/student/Complaints";
import StudentNotices from "./pages/student/Notices";
import StudentDiscipline from "./pages/student/Discipline";
import StudentRoomChange from "./pages/student/RoomChange";

import './index.css'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/" element={<LandingPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="wardens" element={<AdminWardens />} />
            <Route path="rooms" element={<AdminRooms />} />
            <Route path="fees" element={<AdminFees />} />
            <Route path="complaints" element={<AdminComplaints />} />
            <Route path="notices" element={<AdminNotices />} />
            <Route path="discipline" element={<AdminDiscipline />} />
          </Route>

          {/* Warden Routes */}
          <Route path="/warden" element={<ProtectedRoute requiredRole="warden"><WardenLayout /></ProtectedRoute>}>
            <Route index element={<WardenDashboard />} />
            <Route path="attendance" element={<WardenAttendance />} />
            <Route path="leaves" element={<WardenLeaves />} />
            <Route path="room-allocation" element={<WardenRoomAllocation />} />
            <Route path="complaints" element={<WardenComplaints />} />
            <Route path="discipline" element={<WardenDiscipline />} />
            <Route path="notices" element={<WardenNotices />} />
            <Route path="room-changes" element={<WardenRoomChanges />} />
          </Route>

          {/* Student Routes */}
          <Route path="/student" element={<ProtectedRoute requiredRole="student"><StudentLayout /></ProtectedRoute>}>
            <Route index element={<StudentDashboard />} />
            <Route path="fees" element={<StudentFees />} />
            <Route path="leaves" element={<StudentLeaves />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="complaints" element={<StudentComplaints />} />
            <Route path="notices" element={<StudentNotices />} />
            <Route path="discipline" element={<StudentDiscipline />} />
            <Route path="room-change" element={<StudentRoomChange />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
