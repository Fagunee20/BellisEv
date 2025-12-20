import { Link } from "react-router-dom";


export default function AdminDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <p className="mb-4">Volle Kontrolle über alle Module.</p>

      <div className="grid grid-cols-2 gap-4">
        <Link to="/inquiries/new" className="bg-green-600 text-white px-4 py-2 rounded">Neue Anfrage registrieren</Link>
        <Link to="/cases/new" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Neuen Fall anlegen</Link>
        <Link to="/cases" className="bg-blue-500 text-white px-4 py-2 rounded">Alle Fälle</Link>
        <Link to="/fields" className="bg-purple-500 text-white px-4 py-2 rounded">Feldverwaltung</Link>
        <Link to="/users" className="bg-yellow-500 text-white px-4 py-2 rounded">Benutzerverwaltung</Link>
        <Link to="/statistics" className="bg-green-500 text-white px-4 py-2 rounded">Statistiken</Link>
      </div>
    </div>
  );
}
