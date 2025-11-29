// src/pages/Mood.jsx
import React, { useState } from "react";
import { authApi } from "../utils/storageApi";

const STORAGE_KEY = "mindcare_mood_entries_v1";

const QUESTIONS = [
  {
    id: "q1",
    text: "How would you describe your general mood today?",
    options: [
      { label: "Very low / depressed", value: 0 },
      { label: "Somewhat low", value: 1 },
      { label: "Neutral", value: 2 },
      { label: "Good", value: 3 },
      { label: "Very good / happy", value: 4 },
    ],
  },
  {
    id: "q2",
    text: "How was your sleep last night?",
    options: [
      { label: "Very poor", value: 0 },
      { label: "Poor", value: 1 },
      { label: "Okay", value: 2 },
      { label: "Good", value: 3 },
      { label: "Excellent", value: 4 },
    ],
  },
  {
    id: "q3",
    text: "How motivated did you feel today?",
    options: [
      { label: "Not at all", value: 0 },
      { label: "A little", value: 1 },
      { label: "Somewhat", value: 2 },
      { label: "Quite motivated", value: 3 },
      { label: "Very motivated", value: 4 },
    ],
  },
  {
    id: "q4",
    text: "How connected did you feel to others today?",
    options: [
      { label: "Very isolated", value: 0 },
      { label: "Slightly isolated", value: 1 },
      { label: "Neutral", value: 2 },
      { label: "Connected", value: 3 },
      { label: "Very connected", value: 4 },
    ],
  },
  {
    id: "q5",
    text: "How much stress or worry did you have today?",
    options: [
      { label: "Extreme stress", value: 0 },
      { label: "High stress", value: 1 },
      { label: "Moderate stress", value: 2 },
      { label: "Low stress", value: 3 },
      { label: "No stress", value: 4 },
    ],
  },
  {
    id: "q6",
    text: "Overall, how satisfied were you with your day?",
    options: [
      { label: "Very unsatisfied", value: 0 },
      { label: "Unsatisfied", value: 1 },
      { label: "Neutral", value: 2 },
      { label: "Satisfied", value: 3 },
      { label: "Very satisfied", value: 4 },
    ],
  },
];

function computeResult(answers) {
  const maxScore = QUESTIONS.length * 4;
  const total = QUESTIONS.reduce((sum, q) => sum + (Number(answers[q.id] ?? 0)), 0);
  const percent = Math.round((total / maxScore) * 100);
  let level = "Low";
  if (percent >= 70) level = "High";
  else if (percent >= 40) level = "Moderate";
  return { total, percent, level };
}

export default function Mood() {
  const user = authApi.currentUser();

  // initial answers (empty)
  const [answers, setAnswers] = useState(() => {
    const initial = {};
    QUESTIONS.forEach(q => (initial[q.id] = ""));
    return initial;
  });

  // initialize history FROM localStorage using useState initializer (no effect)
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const [result, setResult] = useState(null);

  const handleChange = (qId, value) => {
    setAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    const incomplete = QUESTIONS.some(q => answers[q.id] === "" || answers[q.id] === null);
    if (incomplete) {
      alert("Please answer all questions.");
      return;
    }
    const res = computeResult(answers);
    setResult(res);
  };

  const handleSave = () => {
    if (!result) {
      alert("Please calculate your mood before saving.");
      return;
    }
    try {
      const entry = {
        id: Date.now().toString(),
        user: user ? { name: user.name, email: user.email } : null,
        answers: { ...answers },
        total: result.total,
        percent: result.percent,
        level: result.level,
        at: new Date().toISOString(),
      };
      const all = [entry, ...history];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      setHistory(all);
      alert("Mood entry saved.");
      // clear form
      const cleared = {};
      QUESTIONS.forEach(q => (cleared[q.id] = ""));
      setAnswers(cleared);
      setResult(null);
    } catch {
      alert("Could not save entry.");
    }
  };

  const clearHistory = () => {
    if (!confirm("Clear all saved mood entries?")) return;
    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  };

  return (
    <section style={{ paddingTop: 36, paddingBottom: 60 }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <h2 style={{ textAlign: "center" }}>Mood Tracker</h2>
        <p className="small-muted center" style={{ marginTop: 8 }}>
          Answer a few quick questions — we’ll calculate a simple happiness score and save your entry for later.
        </p>

        <form onSubmit={handleCalculate} style={{ marginTop: 18, display: "grid", gap: 14 }}>
          {QUESTIONS.map((q, i) => (
            <fieldset key={q.id} style={{ border: "none", padding: 0 }}>
              <legend style={{ fontWeight: 700, marginBottom: 8 }}>{i + 1}. {q.text}</legend>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {q.options.map(opt => (
                  <label key={opt.value} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 10, border: "1px solid rgba(15,23,42,0.05)", cursor: "pointer" }}>
                    <input
                      type="radio"
                      name={q.id}
                      value={opt.value}
                      checked={String(answers[q.id]) === String(opt.value)}
                      onChange={() => handleChange(q.id, Number(opt.value))}
                    />
                    <span style={{ fontSize: 14 }}>{opt.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <button type="submit" className="btn btn-primary">Calculate</button>
            <button type="button" className="btn btn-secondary" onClick={() => {
              const cleared = {};
              QUESTIONS.forEach(q => (cleared[q.id] = ""));
              setAnswers(cleared);
              setResult(null);
            }}>Reset</button>

            <div style={{ marginLeft: "auto", alignSelf: "center" }}>
              <button type="button" className="btn" onClick={() => {
                if (!result) {
                  alert("Please calculate first");
                  return;
                }
                handleSave();
              }} style={{ border: "1px dashed rgba(0,0,0,0.06)" }}>
                Save Entry
              </button>
            </div>
          </div>
        </form>

        {result && (
          <div className="card" style={{ marginTop: 18 }}>
            <h3 style={{ marginTop: 0 }}>Result</h3>
            <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ minWidth: 120, textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: "var(--brand-dark)" }}>{result.percent}%</div>
                <div className="small-muted">Happiness score</div>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Level: {result.level}</div>
                <p style={{ margin: 0, color: "#374151" }}>
                  {result.level === "High" && "Great! You’re feeling good. Keep doing what helps — rest, connect, and celebrate small wins."}
                  {result.level === "Moderate" && "You’re doing okay. Consider small changes: a walk, talk to a friend, or a short breathing exercise."}
                  {result.level === "Low" && "It seems like a tough day. Try simple grounding exercises, reach out to someone you trust, or consider booking a session."}
                </p>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-primary" onClick={handleSave}>Save Entry</button>
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ margin: 0 }}>Saved entries</h3>
            <div>
              <button className="btn btn-secondary" onClick={clearHistory}>Clear</button>
            </div>
          </div>

          <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
            {history.length === 0 && <div className="card"><div className="small-muted">No saved entries yet.</div></div>}

            {history.map(h => (
              <div key={h.id} className="card" style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--brand-dark)" }}>{h.level} — {h.percent}%</div>
                  <div className="small-muted">{new Date(h.at).toLocaleString()}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="small-muted">By</div>
                  <div style={{ fontWeight: 700 }}>{h.user?.name || "You (guest)"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
