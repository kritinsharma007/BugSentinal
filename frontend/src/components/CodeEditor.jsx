export default function CodeEditor({ code, setCode }) {
  return (
    <textarea
      value={code}
      onChange={e => setCode(e.target.value)}
      spellCheck={false}
      autoCorrect="off"
      autoCapitalize="off"
      placeholder={"// Paste your buggy code here...\n// BugSentinel will find every issue and fix it"}
      style={{
        width: "100%",
        minHeight: "260px",
        background: "transparent",
        border: "none",
        outline: "none",
        padding: "18px 20px",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "13px",
        color: "#e8edf5",
        resize: "vertical",
        lineHeight: "1.75",
        tabSize: 2,
      }}
    />
  );
}
