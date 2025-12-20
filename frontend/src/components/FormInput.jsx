export default function FormInput({ field, value, onChange }) {
  switch(field.type){
    case "text":
    case "number":
      return <input type={field.type} name={field.name} value={value || ""} onChange={onChange} className="border p-2 rounded w-full" />;
    case "select":
      return <select name={field.name} value={value || ""} onChange={onChange} className="border p-2 rounded w-full">
        {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>;
    case "multiselect":
      return <select multiple name={field.name} value={value || []} onChange={onChange} className="border p-2 rounded w-full">
        {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>;
    case "boolean":
      return <input type="checkbox" checked={value || false} onChange={e => onChange({ target: { name: field.name, value: e.target.checked }})} />;
    case "date":
      return <input type="date" name={field.name} value={value || ""} onChange={onChange} className="border p-2 rounded w-full" />;
    default:
      return null;
  }
}
