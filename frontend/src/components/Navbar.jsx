import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import bellisLogo from "../images/bellislogo.svg";
import { Power } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const userSettingsLink = "/settings";

  const dashboardLink =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "erweiterung"
      ? "/dashboard/erweiterung"
      : "/";

  return (
    <nav className="bg-gray-100 px-8 py-4 flex justify-between items-center shadow-md">
      {/* Left: Logo + App Name */}
      <div className="flex items-center space-x-2">
        <Link to={user ? dashboardLink : "/"}>
          <img src={bellisLogo} alt="Bellis Logo" className="h-12" />
        </Link>

       
      </div>

      {/* Right: Navigation links */}
      <div className="flex space-x-6 items-center">
        {user ? (
          <>
            <Link className="text-black font-semibold" to={dashboardLink}>
              Dashboard
            </Link>

            {/* Hover Dropdown */}
            <div className="relative group">
              <div className="text-black font-semibold cursor-pointer">
                {user.name}
              </div>

              <div
                className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 p-4
                           opacity-0 invisible group-hover:opacity-100 group-hover:visible
                           translate-y-2 group-hover:translate-y-0
                           transition-all duration-200 z-50"
              >
                <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                <p className="text-sm text-gray-500 mb-3">Role: {user.role}</p>

                <Link
                  to={userSettingsLink}
                  className="block text-sm text-blue-600 hover:underline"
                >
                  Settings
                </Link>
              </div>
            </div>

            {/* Logout stays outside */}
            <button onClick={handleLogout} title="Logout" className="p-1">
              <Power className="text-red-400 hover:text-red-600 transition" size={28} />
            </button>
          </>
        ) : (
          <>
            <Link className="text-blue-500 hover:text-blue-700 font-semibold" to="/login">
              Login
            </Link>
            <Link className="text-blue-500 hover:text-blue-700 font-semibold" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}