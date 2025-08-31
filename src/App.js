import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Intro from "./components/Intro";
import Learn from "./components/Learn";
import Game from "./components/Game";
import Result from "./components/Result";

function App() {
  const [page, setPage] = useState("intro"); // intro | learn | play | result
  const [lastScore, setLastScore] = useState(0);
  const [roundsPlayed, setRoundsPlayed] = useState(0);

  const handleGameEnd = (score, rounds) => {
    setLastScore(score);
    setRoundsPlayed(rounds);
    setPage("result");
  };

  return (
    <div className="container">
      <Header current={page} onNavigate={setPage} />
      <main className="content">
        {page === "intro" && <Intro onStartLearn={() => setPage("learn")} onStartPlay={() => setPage("play")} />}
        {page === "learn" && <Learn onPlay={() => setPage("play")} />}
        {page === "play" && <Game onEnd={handleGameEnd} />}
        {page === "result" && (
          <Result
            score={lastScore}
            rounds={roundsPlayed}
            onReplay={() => setPage("play")}
            onHome={() => setPage("intro")}
            onLearn={() => setPage("learn")}
          />
        )}
      </main>
      <footer className="footer">
        Built for teaching 6th graders 💡 | Sentiment Analysis Demo
      </footer>
    </div>
  );
}

export default App;
