import { useState } from "react";
import { installRole } from "../services/api";
import ToolResultCard from "../components/ToolResultCard";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  async function handleInstall() {
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const data = await installRole("data_analyst");
      setResults(data.results || []);
    } catch (err) {
      setError("❌ Failed to connect to agent");
    } finally {
      setLoading(false);
    }
  }
return (
  <div
    style={{
      position: "fixed",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f3f4f6",
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: "420px",
        backgroundColor: "#ffffff",
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "6px" }}>
        OneTap Installer
      </h2>

      <p style={{ textAlign: "center", color: "#6b7280", marginBottom: "20px" }}>
        Role: <strong>Data Analyst</strong>
      </p>

      <button
        onClick={handleInstall}
        disabled={loading}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: loading ? "#9ca3af" : "#2563eb",
          color: "#ffffff",
          fontSize: "15px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Installing..." : "Install Tools"}
      </button>

      {error && (
        <p style={{ color: "#dc2626", textAlign: "center" }}>{error}</p>
      )}

      {results.map((tool, idx) => (
        <ToolResultCard key={idx} tool={tool} />
      ))}
    </div>
  </div>
);


}
