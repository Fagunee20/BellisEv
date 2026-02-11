import { Link } from "react-router-dom";
import { FaPlus, FaFolder, FaUsers, FaChartBar, FaCogs, FaDatabase } from "react-icons/fa";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-20 flex flex-col items-center">
      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-700 text-lg">
          Volle Kontrolle über alle Module.
        </p>
      </header>

      {/* Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl p-5">
        {/* Neue Anfrage */}
        <Link
          to="/inquiries/new"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <FaPlus size={100} style={{ color: "#b6ceebff", marginBottom: "1.5rem" }} />
          <h1 className="font-semibold text-3xl mb-4 text-center">Neue Anfrage</h1>
          <p className="text-gray-600 text-center">
            Legen Sie eine neue Anfrage an.
          </p>
        </Link>

        {/* Neuer Fall */}
        <Link
          to="/cases/new"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <FaFolder size={100} style={{ color: "#b6ceebff", marginBottom: "1.5rem" }} />
          <h1 className="font-semibold text-3xl mb-4 text-center">Neuer Fall</h1>
          <p className="text-gray-600 text-center">
            Erstellen Sie einen neuen Beratungsfall.
          </p>
        </Link>

        {/* Alle Fälle */}
        <Link
          to="/cases"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <FaUsers size={100} style={{ color: "#b6ceebff", marginBottom: "1.5rem" }} />
          <h1 className="font-semibold text-3xl mb-4 text-center">Alle Fälle</h1>
          <p className="text-gray-600 text-center">
            Sehen und verwalten Sie alle Fälle.
          </p>
        </Link>

        {/* Benutzerverwaltung */}
        <Link
          to="/users"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <FaUsers size={100} style={{ color: "#b6ceebff", marginBottom: "1.5rem" }} />
          <h1 className="font-semibold text-3xl mb-4 text-center">Users</h1>
          <p className="text-gray-600 text-center">
            Verwalten Sie Benutzer und Rollen.
          </p>
        </Link>

        

        {/* Statistiken */}
        <Link
          to="/statistics"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <FaChartBar size={100} style={{ color: "#b6ceebff", marginBottom: "1.5rem" }} />
          <h1 className="font-semibold text-3xl mb-4 text-center">Statistiken</h1>
          <p className="text-gray-600 text-center">
            Relevante Statistiken und Reports abrufen.
          </p>
        </Link>
      </div>
    </div>
  );
}
