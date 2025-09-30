import { useState } from "react";

function App() {
  // Tab state → either "interviewee" or "interviewer"
  const [tab, setTab] = useState<"interviewee" | "interviewer">("interviewee");

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Crisp – AI-Powered Interview Assistant</h1>

      {/* Tab Switcher */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setTab("interviewee")} style={{ marginRight: "10px" }}>
          Interviewee
        </button>
        <button onClick={() => setTab("interviewer")}>
          Interviewer
        </button>
      </div>

      {/* Tab Content */}
      {tab === "interviewee" ? (
        <div>
          <h2>Interviewee Chat</h2>
          <p>Here the candidate will upload a resume and chat…</p>
        </div>
      ) : (
        <div>
          <h2>Interviewer Dashboard</h2>
          <p>Here the interviewer will see the candidate list…</p>
        </div>
      )}
    </div>
  );
}

export default App;
