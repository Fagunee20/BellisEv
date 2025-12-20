import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import { getCases } from "../api/cases.js";

export default function Cases() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const data = await getCases(token);
        setCases(data);
      } catch (err) {
        console.error(err);
        setError("Fehler beim Laden der Fälle");
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, [token]);

  if (loading) return <div className="p-6">Lade Fälle...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Alle Fälle</h1>

      {cases.length === 0 ? (
        <p>Keine Fälle gefunden</p>
      ) : (
        <div className="space-y-3">
          {cases.map(c => (
            <div
              key={c._id}
              onClick={() => navigate(`/cases/${c._id}`)}
              className="p-4 border rounded hover:bg-gray-100 cursor-pointer"
            >
              {/* Only show alias */}
              <div className="font-semibold">{c.alias || "Kein Alias"}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
