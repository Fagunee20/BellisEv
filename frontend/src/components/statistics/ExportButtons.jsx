import Papa from "papaparse/papaparse.min.js";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export default function ExportButtons({ stats }) {
  if (!stats) return null;

  // -------------------------
  // Format stats into table rows
  // -------------------------
  const formatStats = () => {
    const sections = [
      ["Wohnort", stats.wohnort],
      ["Nationalität", stats.nationalitaet],
      ["Geschlechtsidentität", stats.geschlechtsidentitaet],
      ["Alter", stats.alter],
    ];

    const rows = [];
    for (const [category, block] of sections) {
      if (!block) continue;
      for (const key in block) {
        rows.push({
          Kategorie: category,
          Wert: key || "Unbekannt",
          Anzahl: block[key],
        });
      }
    }
    return rows;
  };

  const tableRows = formatStats();

  // -------------------------
  // CSV export
  // -------------------------
  const exportCSV = () => {
    const csv = Papa.unparse(tableRows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "statistik.csv";
    link.click();
  };

  // -------------------------
  // XLSX export
  // -------------------------
  const exportXLSX = () => {
    const ws = XLSX.utils.json_to_sheet(tableRows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Statistik");
    XLSX.writeFile(wb, "statistik.xlsx");
  };

  // -------------------------
  // PDF export with professional layout
  // -------------------------
  const exportPDF = () => {
  const doc = new jsPDF(); // <-- modern ESM constructor

  doc.setFontSize(16);
  doc.text("Statistik Export", 14, 15);

  // modern syntax
  autoTable(doc, {
    startY: 25,
    head: [["Kategorie", "Wert", "Anzahl"]],
    body: tableRows.map((r) => [r.Kategorie, r.Wert, r.Anzahl]),
    styles: { fontSize: 10 },
    headStyles: { fillColor: [41, 128, 185], textColor: 255 },
    theme: "grid",
  });

  doc.save("statistik.pdf");
};


  // -------------------------
  // Render buttons
  // -------------------------
  return (
    <div className="bg-white rounded-xl shadow p-6 flex gap-4 flex-wrap">
      <button
        onClick={exportCSV}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 shadow"
      >
        CSV exportieren
      </button>

      <button
        onClick={exportXLSX}
        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 shadow"
      >
        XLSX exportieren
      </button>

      <button
        onClick={exportPDF}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 shadow"
      >
        PDF exportieren
      </button>
    </div>
  );
}
