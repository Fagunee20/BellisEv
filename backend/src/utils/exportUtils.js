import { Parser } from "json2csv";
import XLSX from "xlsx";

export function exportToCSV(objects, fields) {
  const opts = fields ? { fields } : {};
  const parser = new Parser(opts);
  return parser.parse(objects);
}

export function exportToXLSX(objects, sheetName = "Faelle") {
  const ws = XLSX.utils.json_to_sheet(objects);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  return XLSX.write(wb, { type: "buffer", bookType: "xlsx" });
}
