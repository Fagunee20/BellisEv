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

export default function App() {
  const { user, loading } = useAuth(); // include loading

  const PrivateRoute = ({ children, roles }) => {
    if (loading) return <div>Loading...</div>; // wait until user is loaded
    if (!user) return <Navigate to="/login" />;
    if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
    return children;
  };

  const renderDashboard = () => {
    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    switch (user.role) {
      case "admin":
        return <AdminDashboard />;
      case "erweiterung":
        return <ErweiterungDashboard />;
      case "basis":
        return <BasisDashboard />;
      default:
        return <Navigate to="/login" />;
    }
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private routes */}
        <Route path="/" element={<PrivateRoute>{renderDashboard()}</PrivateRoute>} />
        <Route path="/cases" element={<PrivateRoute><Cases /></PrivateRoute>} />
        <Route path="/cases/new" element={<PrivateRoute><CaseNew /></PrivateRoute>} />
        <Route path="/cases/:id" element={<PrivateRoute><CaseDetail /></PrivateRoute>} />
        <Route path="/inquiries" element={<PrivateRoute><Inquiries /></PrivateRoute>} />
        <Route path="/inquiries/new" element={<PrivateRoute><InquiryNew /></PrivateRoute>} />
        <Route path="/users" element={<PrivateRoute roles={["admin"]}><Users /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}
