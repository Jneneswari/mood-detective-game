import React from "react";

function Intro({ onStartLearn, onStartPlay }) {
  return (
    <div className="card">
      <div className="hero">
        <h1>Welcome, Junior Detective! 🔍</h1>
        <p>
          Cupcakes are missing from the school cafeteria! We’ll use{" "}
          <strong>Sentiment Analysis</strong> to read notes and guess the
          mood behind the words. Ready to learn and play?
        </p>
      </div>

      <div className="grid cols-2" style={{ marginTop: 18 }}>
        <div className="card">
          <h3>📘 Learn</h3>
          <p>
            Type your own sentence and see if it’s <span className="badge pos">Positive</span>,{" "}
            <span className="badge neg">Negative</span>, or{" "}
            <span className="badge neu">Neutral</span>.
          </p>
          <div className="center" style={{ marginTop: 12 }}>
            <button className="btn secondary" onClick={onStartLearn}>Start Learning</button>
          </div>
        </div>

        <div className="card">
          <h3>🎮 Play</h3>
          <p>
            Read a clue, guess the mood, beat the timer, and set a high score!
          </p>
          <div className="center" style={{ marginTop: 12 }}>
            <button className="btn" onClick={onStartPlay}>Start Game</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Intro;
