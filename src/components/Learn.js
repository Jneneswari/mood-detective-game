import React, { useState } from "react";
import { analyzeSentence } from "../utils/sentiment";

function Learn({ onPlay }) {
  const [text, setText] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = () => {
    setAnalysis(analyzeSentence(text));
  };

  return (
    <div className="card">
      <h2>📘 Learn: Try Your Own Sentence</h2>
      <p className="small">
        Computers look for helpful words. Words like <em>love, great, awesome</em> push the score up.
        Words like <em>sad, hate, angry</em> push it down. If the score is 0, it’s Neutral.
      </p>

      <div style={{ marginTop: 12 }}>
        <textarea
          className="kid-input"
          rows={4}
          placeholder='Try: "I love ice cream" or "I hate homework"'
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn" onClick={handleAnalyze}>Analyze</button>
        <button className="btn secondary" onClick={() => setText("")}>Clear</button>
        <button className="btn secondary" onClick={onPlay}>Play the Game</button>
      </div>

      {analysis && (
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Result {analysis.emoji}</h3>
          <p>
            Mood:{" "}
            {analysis.label === "Positive" ? (
              <span className="badge pos">Positive</span>
            ) : analysis.label === "Negative" ? (
              <span className="badge neg">Negative</span>
            ) : (
              <span className="badge neu">Neutral</span>
            )}
          </p>
          <p>Score: <strong>{analysis.score}</strong></p>
          <p className="small">
            <em>Note:</em> This is a simple rule-based demo for learning. Real systems use
            bigger models and more context!
          </p>
        </div>
      )}
    </div>
  );
}

export default Learn;
