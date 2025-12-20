import { Link } from "react-router-dom";
import { FaChartBar, FaPlus, FaFolder, FaUsers } from "react-icons/fa";

export default function BasisDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-20 flex flex-col items-center">
      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-2">Basis Dashboard</h1>
        <p className="text-gray-700 text-lg">
          Willkommen! Hier sehen Sie Ihre Beratungsfälle.
        </p>
      </header>

      {/* Action Buttons using Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl p-5">
        {/* Neue Anfrage */}
        <Link
          to="/inquiries/new"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <FaPlus size={100} style={{ color: "#b6ceebff", marginBottom: "1.5rem" }} />
          <h1 className="font-semibold text-3xl mb-4 text-center">Neue Anfrage</h1>
          <p className="text-gray-600 text-center">
            Hier können Sie eine neue Anfrage anlegen.
          </p>
        </Link>

        {/* Neuen Fall */}
        <Link
          to="/cases/new"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <FaFolder size={100} style={{ color: "#b6ceebff", marginBottom: "1.5rem" }} />
          <h1 className="font-semibold text-3xl mb-4 text-center">Neuer Fall</h1>
          <p className="text-gray-600 text-center">
            Legen Sie einen neuen Beratungsfall an.
          </p>
        </Link>

        {/* Meine Fälle */}
        <Link
          to="/cases"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <FaUsers size={100} style={{ color: "#b6ceebff", marginBottom: "1.5rem" }} />
          <h1 className="font-semibold text-3xl mb-4 text-center">Meine Fälle</h1>
          <p className="text-gray-600 text-center">
            Sehen und verwalten Sie Ihre bestehenden Fälle.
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
            Rufen Sie relevante Statistiken und Reports ab.
          </p>
        </Link>
      </div>
    </div>
  );
}
