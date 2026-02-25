import { Link } from "react-router-dom";
import { FaPlus, FaFolder, FaUsers, FaChartBar, FaCogs, FaDatabase } from "react-icons/fa";
import AnfrageImg from "../../images/New_Anfrage.png";
import UsersImg from "../../images/User1.png";
import CaseImg from "../../images/New_Case.png";
import AllCaseImg from "../../images/New_CaseList.png";
import StatisticsImg from "../../images/Statistics.png";
import SettingsImg from "../../images/Settings.png";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-20 flex flex-col items-center">
      {/* Header */}
      <header className="mb-12 text-center">
       <h1 className="text-5xl font-bold tracking-tight mb-2 drop-shadow-sm">
  <span className="text-yellow-500">Admin</span>{" "}
  <span>Dashboard</span>
</h1>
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
      <img
          src={AnfrageImg}
          alt="Neue Anfrage"
          className="w-35 h-35 object-contain p-1 "
      />
  <h1 className="text-2xl font-semibold tracking-tight mb-3 text-center py-4">Neue Anfrage</h1>
  <p className="text-gray-600 text-center">Legen Sie eine neue Anfrage an.</p>
</Link>

        {/* Neuer Fall */}
        <Link
          to="/cases/new"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <img
          src={CaseImg}
          alt="Case"
          className="w-35 h-35 object-contain p-1 "
      />
          <h1 className="text-2xl font-semibold tracking-tight mb-3 text-center py-4">Neuer Fall</h1>
          <p className="text-gray-600 text-center">
            Erstellen Sie einen neuen Beratungsfall.
          </p>
        </Link>

        {/* Alle Fälle */}
        <Link
          to="/cases"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
         <img
          src={AllCaseImg}
          alt="Case"
          className="w-33 h-33 object-contain p-1 "
      />
          <h1 className="text-2xl font-semibold tracking-tight mb-3 text-center py-4">Alle Fälle</h1>
          <p className="text-gray-600 text-center">
            Sehen und verwalten Sie alle Fälle.
          </p>
        </Link>

        {/* Benutzerverwaltung */}
        <Link
          to="/users"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <img
          src={UsersImg}
          alt="Users"
          className="w-34 h-34 object-contain p-1 "
      />
          <h1 className="text-2xl font-semibold tracking-tight mb-3 text-center py-4 ">Users</h1>
          <p className="text-gray-600 text-center">
            Verwalten Sie Benutzer und Rollen.
          </p>
        </Link>

        

        {/* Statistiken */}
        <Link
          to="/statistics"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <img
          src={StatisticsImg}
          alt="Users"
          className="w-34 h-34 object-contain p-1 "
      />
          <h1 className="text-2xl font-semibold tracking-tight mb-3 text-center py-4">Statistiken</h1>
          <p className="text-gray-600 text-center">
            Relevante Statistiken und Reports abrufen.
          </p>
        </Link>

         {/* Settings */}
        <Link
          to="/settings"
          className="bg-white rounded-xl shadow-lg px-10 py-10 flex flex-col items-center hover:shadow-2xl transition min-h-[400px]"
        >
          <img
          src={SettingsImg}
          alt="Users"
          className="w-34 h-34 object-contain p-1 "
      />
          <h1 className="text-2xl font-semibold tracking-tight mb-3 text-center py-4">Settings</h1>
          <p className="text-gray-600 text-center">
            Relevante Statistiken und Reports abrufen.
          </p>
        </Link>
      </div>
    </div>
  );
}
