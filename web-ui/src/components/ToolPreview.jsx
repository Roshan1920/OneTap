export default function ToolPreview({ tools }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <p style={{ fontWeight: 600, marginBottom: "8px" }}>
        Tools to be installed:
      </p>

      <ul style={{ paddingLeft: "18px", color: "#374151" }}>
        {tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </div>
  );
}
