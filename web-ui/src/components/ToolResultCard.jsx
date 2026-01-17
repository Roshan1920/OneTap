export default function ToolResultCard({ tool }) {
  // ✅ Define displayName safely
  const displayName = tool.tool
    ? tool.tool.replace(/\./g, " ").replace(/([A-Z])/g, " $1").trim()
    : "Unknown Tool";

  const statusColor = tool.success ? "#16a34a" : "#dc2626";

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        padding: "12px",
        marginBottom: "10px",
        background: "#fafafa",
      }}
    >
      {/* Tool name */}
      <h4 style={{ margin: "0 0 4px 0", fontSize: "15px" }}>
        {displayName}
      </h4>

      {/* Status */}
      <p style={{ margin: 0, color: statusColor, fontSize: "14px" }}>
        {tool.success ? "✅ " : "❌ "}
        {tool.message}
      </p>
    </div>
  );
}
