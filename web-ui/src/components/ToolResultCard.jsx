const TOOL_LABELS = {
  "Git.Git": "Git",
  "Python.Python.3.12": "Python 3.12",
  "Microsoft.VisualStudioCode": "VS Code",
  "PostgreSQL.PostgreSQL": "PostgreSQL",
};

export default function ToolResultCard({ tool }) {
  const statusColor = tool.success ? "#16a34a" : "#dc2626";

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        padding: "12px",
        marginBottom: "12px",
      }}
    >
      <div style={{ fontWeight: 600 }}>
        {TOOL_LABELS[tool.tool] || tool.tool}
      </div>

      <div style={{ color: statusColor, fontSize: "14px", marginTop: "4px" }}>
        {tool.success ? "✅ " : "❌ "}
        {tool.message}
      </div>
    </div>
  );
}
