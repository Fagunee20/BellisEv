import { useAuth } from "../context/authContext.jsx";
import BasisDashboard from "./pages/dashboard/BasisDashboard.jsx";
import ErweiterungDashboard from "./pages/dashboard/ErweiterungDashboard.jsx";
import AdminDashboard from "./pages/dashboard/AdminDashboard.jsx";

export default function DashboardRouter() {
  const { user } = useAuth();

  if (!user) return <div>Loading...</div>;

  switch (user.role) {
    case "basis":
      return <BasisDashboard />;
    case "erweiterung":
      return <ErweiterungDashboard />;
    case "admin":
      return <AdminDashboard />;
    default:
      return <div>Unbekannte Rolle</div>;
  }
}
