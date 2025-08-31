import React from "react";

function Header({ current, onNavigate }) {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="brand" role="img" aria-label="logo">
          🕵️‍♂️ Mood Detective
        </div>
        <div className="grow" />
        <button
          className={`nav-btn ${current === "intro" ? "active" : ""}`}
          onClick={() => onNavigate("intro")}
        >
          Home
        </button>
        <button
          className={`nav-btn ${current === "learn" ? "active" : ""}`}
          onClick={() => onNavigate("learn")}
        >
          Learn
        </button>
        <button
          className={`nav-btn ${current === "play" ? "active" : ""}`}
          onClick={() => onNavigate("play")}
        >
          Play
        </button>
      </div>
    </nav>
  );
}

export default Header;
