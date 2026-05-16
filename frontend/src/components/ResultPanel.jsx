import { useState } from "react";

export default function ResultPanel({ result, language }) {
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState("fixed");

  const handleCopy = () => {
    navigator.clipboard.writeText(result.fixed_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, animation: "slideUp 0.4s ease", flex: 1 }}>
      <style>{`
        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
      `}</style>

      {/* Bugs found */}
      {result.bugs_found.length > 0 && (
        <div style={{
          background: "rgba(255,82,82,0.05)",
          border: "1px solid rgba(255,82,82,0.15)",
          borderRadius: 10,
          padding: "14px 16px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff5252", display: "inline-block", boxShadow: "0 0 8px #ff5252" }}/>
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#ff5252", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {result.bugs_found.length} Bug{result.bugs_found.length > 1 ? "s" : ""} Found
            </span>
          </div>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
            {result.bugs_found.map((bug, i) => (
              <li key={i} style={{ display: "flex", gap: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#c0c8d4", lineHeight: 1.5 }}>
                <span style={{ color: "#ff5252", flexShrink: 0, marginTop: 1 }}>→</span>
                {bug}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, borderBottom: "1px solid rgba(255,255,255,0.07)", paddingBottom: 0 }}>
        {["fixed", "explanation"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 11,
            padding: "6px 14px",
            background: "transparent",
            border: "none",
            borderBottom: tab === t ? "2px solid #00ff9d" : "2px solid transparent",
            color: tab === t ? "#00ff9d" : "rgba(255,255,255,0.35)",
            cursor: "pointer",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            transition: "color 0.15s",
            marginBottom: -1,
          }}>
            {t === "fixed" ? "Fixed Code" : "Explanation"}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === "fixed" && (
        <div style={{ flex: 1, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 14px", background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#00ff9d", letterSpacing: "0.08em" }}>✓ CORRECTED</span>
            <button onClick={handleCopy} style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 10,
              padding: "4px 12px",
              borderRadius: 4,
              border: `1px solid ${copied ? "rgba(0,255,157,0.4)" : "rgba(255,255,255,0.1)"}`,
              background: copied ? "rgba(0,255,157,0.08)" : "transparent",
              color: copied ? "#00ff9d" : "rgba(255,255,255,0.4)",
              cursor: "pointer",
              transition: "all 0.2s",
            }}>
              {copied ? "✓ Copied!" : "Copy"}
            </button>
          </div>
          <pre style={{ padding: "18px 20px", fontFamily: "JetBrains Mono, monospace", fontSize: 12.5, color: "#c8d4e8", overflow: "auto", lineHeight: 1.75, margin: 0, flex: 1 }}>
            <code>{result.fixed_code}</code>
          </pre>
        </div>
      )}

      {tab === "explanation" && (
        <div style={{ flex: 1, background: "rgba(0,255,157,0.03)", border: "1px solid rgba(0,255,157,0.1)", borderRadius: 10, padding: "18px 20px" }}>
          <p style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 14, color: "#b0bac8", lineHeight: 1.8 }}>
            {result.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
