import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import bellisLogo from "../images/bellislogo.svg"; // adjust path
import bottomImage from "../images/footer-image.png";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Determine dashboard link based on role
  const dashboardLink = user?.role === "admin"
    ? "/dashboard/admin"
    : user?.role === "erweiterung"
    ? "/dashboard/erweiterung"
    : user?.role === "basis"
    ? "/"
    : "/";

  return (
    <nav className="bg-grey-100 text-white px-8 py-4 flex justify-between items-center shadow-md">
      {/* Left: Logo + App Name */}
      <div className="flex items-center space-x-2">
        <Link to={user ? dashboardLink : "/"}>
          <img src={bellisLogo} alt="Bellis Logo" className="h-15" />
        </Link>
        <Link to={user ? dashboardLink : "/"} className="text-xl font-bold hover:text-gray-200">
          BellisApp
        </Link>
      </div>

      {/* Right: Navigation links */}
      <div className="flex space-x-4 items-center">
        {/* Show only when logged in */}
        {user && (
          <>
            <Link className="text-blue-500 font-semibold" to={dashboardLink}>
              Dashboard
            </Link>

            {user.role === "admin" && (
              <Link className="text-blue-500 font-semibold" to="/users">
                Benutzer
              </Link>
            )}

            <span className="text-blue-500 font-semibold">
              {user.name} ({user.role})
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-200"
            >
              Logout
            </button>
          </>
        )}

        {/* If not logged in */}
        {!user && (
          <>
            <Link className="text-blue-500 hover:text-gray-200 font-semibold" to="/login">
              Login
            </Link>
            <Link className=" text-blue-500 hover:text-gray-200 font-semibold" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
