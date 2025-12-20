import { useEffect, useState } from "react";
import { getInquiries } from "../api/inquiries";

export default function Inquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadInquiries = async () => {
      try {
        const data = await getInquiries();
        setInquiries(data);
      } catch (err) {
        console.error(err);
        setError("Fehler beim Laden der Anfragen");
      } finally {
        setLoading(false);
      }
    };

    loadInquiries();
  }, []);

  if (loading) {
    return <div className="p-6 text-center">Lade Anfragen...</div>;
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-100 text-red-700 p-3 rounded">{error}</div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Benutzeranfragen</h1>

      {inquiries.length === 0 ? (
        <div className="p-4 bg-gray-100 rounded">
          Keine Anfragen vorhanden.
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq) => (
            <div
              key={inq._id}
              className="p-4 bg-white rounded shadow border border-gray-200"
            >
              <p>
                <span className="font-semibold">Name:</span> {inq.name}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {inq.email}
              </p>
              <p className="mt-2">
                <span className="font-semibold">Nachricht:</span>
                <br />
                {inq.message}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Eingereicht am:{" "}
                {new Date(inq.createdAt).toLocaleDateString("de-DE")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
