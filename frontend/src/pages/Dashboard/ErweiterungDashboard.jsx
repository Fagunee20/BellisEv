import { Link } from "react-router-dom";

export default function ErweiterungDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Erweiterung Dashboard</h1>
      <p className="mb-4">Sie können Fälle erstellen und bearbeiten.</p>

      <div className="space-x-4">
        <Link to="/inquiries/new" className="bg-green-600 text-white px-4 py-2 rounded">Neue Anfrage registrieren</Link>
        <Link to="/cases/new" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Neuen Fall anlegen</Link>
        <Link to="/cases" className="bg-blue-500 text-white px-4 py-2 rounded">Alle Fälle</Link>
        <Link to="/cases/new" className="bg-green-500 text-white px-4 py-2 rounded">Neuen Fall anlegen</Link>
      </div>
    </div>
  );
}
