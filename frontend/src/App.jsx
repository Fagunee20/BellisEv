import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/authContext.jsx";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AdminDashboard from "./pages/Dashboard/AdminDashboard.jsx";
import BasisDashboard from "./pages/Dashboard/BasisDashboard.jsx";
import ErweiterungDashboard from "./pages/Dashboard/ErweiterungDashboard.jsx";
import Cases from "./pages/Cases.jsx";
import CaseDetail from "./pages/CaseDetail.jsx";
import CaseNew from "./pages/CaseForm.jsx";
import Inquiries from "./pages/Inquiries.jsx";
import InquiryNew from "./pages/InquiryForm.jsx";
import Users from "./pages/Users.jsx";
import Navbar from "./components/Navbar.jsx";
import Statistics from "./pages/Statistics";
import Settings from "./pages/Settings.jsx"; // ✅ ADD

export default function App() {
  const { user, loading } = useAuth();

  const PrivateRoute = ({ children, roles }) => {
    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
    return children;
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard routes */}
        <Route
          path="/dashboard/admin"
          element={
            <PrivateRoute roles={["admin"]}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/erweiterung"
          element={
            <PrivateRoute roles={["erweiterung"]}>
              <ErweiterungDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/basis"
          element={
            <PrivateRoute roles={["basis"]}>
              <BasisDashboard />
            </PrivateRoute>
          }
        />

        {/* Other private routes */}
        <Route
          path="/cases"
          element={
            <PrivateRoute roles={["admin", "erweiterung", "basis"]}>
              <Cases />
            </PrivateRoute>
          }
        />
        <Route
          path="/cases/new"
          element={
            <PrivateRoute roles={["admin", "erweiterung", "basis"]}>
              <CaseNew />
            </PrivateRoute>
          }
        />
        <Route
          path="/cases/:id"
          element={
            <PrivateRoute roles={["admin", "erweiterung", "basis"]}>
              <CaseDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/inquiries"
          element={
            <PrivateRoute roles={["admin", "erweiterung", "basis"]}>
              <Inquiries />
            </PrivateRoute>
          }
        />
        <Route
          path="/inquiries/new"
          element={
            <PrivateRoute roles={["admin", "erweiterung", "basis"]}>
              <InquiryNew />
            </PrivateRoute>
          }
        />
        <Route
          path="/users"
          element={
            <PrivateRoute roles={["admin"]}>
              <Users />
            </PrivateRoute>
          }
        />
        <Route
          path="/statistics"
          element={
            <PrivateRoute roles={["admin", "erweiterung", "basis"]}>
              <Statistics />
            </PrivateRoute>
          }
        />

        ✅ Settings route
        <Route
          path="/settings"
          element={
            <PrivateRoute roles={["admin", "erweiterung", "basis"]}>
              <Settings />
            </PrivateRoute>
          }
        />

        {/* Redirect unknown routes */}
        <Route
          path="*"
          element={user ? <Navigate to={`/dashboard/${user.role}`} /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
}