import { useState } from "react";
import CodeEditor from "./components/CodeEditor";
import ResultPanel from "./components/ResultPanel";
import "./App.css";

const LANGUAGES = ["python", "javascript", "typescript", "java", "c++", "go", "rust"];

const EXAMPLES = [
  { lang: "python", code: `def calculate_average(numbers):\n    total = 0\n    for n in numbers\n        total += n\n    return total / len(numbers)\n\nresult = calculate_average([10, 20, 30])\nprint("Average:", results)` },
  { lang: "javascript", code: `async function fetchUser(id) {\n  const res = await fetch('/api/user/' + id)\n  const data = res.json()\n  if (data.status = 200) {\n    return data.user\n  }\n}` },
];

export default function App() {
  const [code, setCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [language, setLanguage] = useState("python");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFix = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("http://localhost:8000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: errorMessage }),
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError("Failed to connect to backend. Make sure the server is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  const loadExample = () => {
    const ex = EXAMPLES.find(e => e.lang === language) || EXAMPLES[0];
    setCode(ex.code);
    setLanguage(ex.lang);
  };

  const getFilename = () => {
    const map = { python: "main.py", javascript: "index.js", typescript: "index.ts", java: "Main.java", go: "main.go", rust: "main.rs" };
    return map[language] || `main.${language}`;
  };

  return (
    <div className="app">
      <div className="ambient">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark">
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
                <polygon points="16,2 30,10 30,22 16,30 2,22 2,10" stroke="#00ff9d" strokeWidth="1.5" fill="none"/>
                <polygon points="16,8 24,13 24,19 16,24 8,19 8,13" stroke="#00ff9d" strokeWidth="1" fill="rgba(0,255,157,0.08)"/>
                <circle cx="16" cy="16" r="3" fill="#00ff9d"/>
              </svg>
            </div>
            <div>
              <h1 className="brand-name">BugSentinel</h1>
              <p className="brand-sub">AI-Powered Code Repair</p>
            </div>
          </div>
          <nav className="header-nav">
            <span className="nav-badge">GPT-4</span>
            <span className="nav-badge">FastAPI</span>
          </nav>
        </div>
      </header>

      <main className="main">
        <div className="hero">
          <h2 className="hero-title">Drop your broken code.<br/>Walk away with clean code.</h2>
          <p className="hero-desc">Paste any code, get instant bug detection, root cause analysis, and a production-ready fix.</p>
        </div>

        <div className="workspace">
          <div className="panel panel-left">
            <div className="panel-header">
              <span className="panel-label">Input</span>
              <div className="lang-pills">
                {LANGUAGES.map(l => (
                  <button key={l} className={`lang-pill ${language === l ? "active" : ""}`} onClick={() => setLanguage(l)}>{l}</button>
                ))}
              </div>
            </div>

            <div className={`editor-wrap ${loading ? "scanning" : ""}`}>
              <div className="editor-chrome">
                <div className="chrome-dots"><span/><span/><span/></div>
                <span className="chrome-filename">{getFilename()}</span>
                <button className="example-btn" onClick={loadExample}>Load example</button>
              </div>
              <CodeEditor code={code} setCode={setCode} language={language} />
            </div>

            <div className="error-input-wrap">
              <label className="field-label">
                <span className="label-icon">⚠</span>
                Error / Traceback <span className="optional-tag">optional</span>
              </label>
              <textarea
                className="error-textarea"
                placeholder="Paste the error message or stack trace here..."
                value={errorMessage}
                onChange={e => setErrorMessage(e.target.value)}
                rows={3}
              />
            </div>

            <button className="fix-btn" onClick={handleFix} disabled={loading || !code.trim()}>
              {loading ? (
                <span className="btn-inner">
                  <span className="btn-spinner"/>
                  Analyzing code...
                </span>
              ) : (
                <span className="btn-inner">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Fix My Code
                </span>
              )}
            </button>

            {error && <div className="error-banner"><span>✕</span>{error}</div>}
          </div>

          <div className="panel panel-right">
            <div className="panel-header">
              <span className="panel-label">Output</span>
              {result && <span className="status-badge">✓ Fixed</span>}
            </div>

            {!result && !loading && (
              <div className="empty-state">
                <div className="empty-rings">
                  <div className="ring ring-1"/>
                  <div className="ring ring-2"/>
                  <div className="ring ring-3"/>
                  <div className="ring-dot"/>
                </div>
                <p className="empty-title">Awaiting analysis</p>
                <p className="empty-sub">Paste your code and hit <strong>Fix My Code</strong></p>
              </div>
            )}

            {loading && (
              <div className="loading-state">
                <div className="loading-bars">
                  {[...Array(5)].map((_, i) => <span key={i} className="bar" style={{ animationDelay: `${i * 0.12}s` }}/>)}
                </div>
                <p className="loading-label">Scanning for bugs...</p>
                <div className="loading-steps">
                  {["Parsing AST", "Detecting issues", "Generating fix"].map((s, i) => (
                    <div key={i} className={`step ${i === 0 ? "done" : i === 1 ? "active" : ""}`}>
                      <span className="step-dot"/>
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result && <ResultPanel result={result} language={language}/>}
          </div>
        </div>
      </main>

      <footer className="footer">
        <span>BugSentinel</span>
        <span className="footer-dot">·</span>
        <span>FastAPI + OpenAI GPT-4 + React</span>
      </footer>
    </div>
  );
}
