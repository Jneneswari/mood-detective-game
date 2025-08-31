import React, { useEffect, useState } from "react";

function Result({ score, rounds, onReplay, onHome, onLearn }) {
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const hs = Number(localStorage.getItem("mdg_highscore") || 0);
    setHighScore(hs);
  }, []);

  // Stars logic
  const stars =
    score === rounds
      ? "⭐⭐⭐"
      : score >= Math.ceil(rounds * 0.7)
      ? "⭐⭐"
      : score >= Math.ceil(rounds * 0.4)
      ? "⭐"
      : "";

  // Emotion message (positive / neutral / negative)
  let emotionMsg = "";
  if (score === rounds) {
    emotionMsg = "Amazing! Perfectly Positive Energy ✨";
  } else if (score >= Math.ceil(rounds * 0.7)) {
    emotionMsg = "Great job! Mostly Happy vibes 😀";
  } else if (score >= Math.ceil(rounds * 0.4)) {
    emotionMsg = "Hmm… That’s Neutral. Balanced Calm 😐";
  } else {
    emotionMsg = "Don’t worry! Sometimes we feel Sad 😢. Try again!";
  }

  return (
    <div className="card">
      <h2>🏆 Game Over!</h2>
      <p style={{ fontSize: 18 }}>
        You scored <strong>{score}</strong> out of <strong>{rounds}</strong>{" "}
        {stars}
      </p>
      <p className="small">High Score: <strong>{highScore}</strong></p>

      {/* Emotion message */}
      <p style={{ fontStyle: "italic", marginTop: 10 }}>{emotionMsg}</p>

      <div className="card" style={{ marginTop: 14 }}>
        <h3>What did we learn?</h3>
        <ul>
          <li>Words can carry feelings — that’s sentiment!</li>
          <li>
            We can label clues as{" "}
            <span className="badge pos">Happy</span>,{" "}
            <span className="badge neg">Sad/Angry</span>, or{" "}
            <span className="badge neu">Neutral/Calm</span>.
          </li>
          <li>
            Real apps use larger models; this game teaches the concept in a
            simple way.
          </li>
        </ul>
      </div>

      <div className="row" style={{ marginTop: 14 }}>
        <button className="btn" onClick={onReplay}>Play Again</button>
        <button className="btn secondary" onClick={onLearn}>Practice (Learn)</button>
        <button className="btn secondary" onClick={onHome}>Home</button>
      </div>
    </div>
  );
}

export default Result;
