
import Editor from "@monaco-editor/react";
import mermaid from "mermaid";
import { useEffect, useRef, useState } from "react";
mermaid.initialize({ startOnLoad: false });

const flowchart = `flowchart TD
  A([Start]) --> B[/Read number n/]
  B --> C{n is even?}
  C -- Yes --> D[/Print Even/]
  C -- No --> E[/Print Odd/]
  D --> F([End])
  E --> F`;

export default function App() {
  const diagramRef = useRef(null);
  const [code, setCode] = useState("n = int(input())\n");
  const [result, setResult] = useState(null);

async function runCode() {
  try {
    const res = await fetch("http://localhost:8000/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, problem_id: 1 }),
    });
    if (!res.ok) {
      alert("Backend error: " + res.status);
      return;
    }
    setResult(await res.json());
  } catch (err) {
    alert("Can't reach backend: " + err.message);
  }
}
  useEffect(() => {
    const id = "diagram-" + Math.random().toString(36).slice(2);
    mermaid
      .render(id, flowchart)
      .then(({ svg }) => {
        if (diagramRef.current) diagramRef.current.innerHTML = svg;
      })
      .catch((err) => {
        if (diagramRef.current)
          diagramRef.current.innerText = "Diagram error: " + err.message;
      });
  }, []);

  return (
    <div style={{ display: "flex", gap: 20, padding: 20 }}>
      <div style={{ flex: 1 }}>
        <h3>Problem (flowchart)</h3>
        <div ref={diagramRef} />
      </div>
      <div style={{ flex: 1 }}>
        <h3>Your code</h3>
    <Editor
  height="400px"
  defaultLanguage="python"
  value={code}
  onChange={(v) => setCode(v || "")}
  theme="vs-dark"
/>
<button onClick={runCode} style={{ marginTop: 10 }}>Run</button>
{result && (
  <div style={{ marginTop: 10 }}>
    <b>{result.passed ? "All tests passed " : "Some tests failed ❌"}</b>
    {result.results.map((r, i) => (
      <div key={i}>
        {r.passed ? "Correct" : "Wrong"} input {r.input}: expected {r.expected}, got {r.got || r.error}
      </div>
    ))}
  </div>
)}
      </div>    
  </div>
  );
} 