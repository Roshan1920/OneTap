export default function RoleSelector({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%",
        padding: "10px",
        marginBottom: "16px",
        borderRadius: "8px",
        border: "1px solid #d1d5db",
        fontSize: "14px"
      }}
    >
      <option value="data_analyst">Data Analyst</option>
      <option value="data_scientist">Data Scientist</option>
      <option value="backend_dev">Backend Developer</option>
    </select>
  );
}