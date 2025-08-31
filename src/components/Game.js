import React, { useState, useMemo } from "react";
import { CLUES, MOODS, MOOD_CATEGORIES } from "../components/Clues";
import ProgressBar from "./ProgressBar";

// shuffle helper
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

function Game({ onEnd }) {
  const roundsLimit = 5;

  const selectedClues = useMemo(
    () => shuffleArray(CLUES).slice(0, roundsLimit),
    []
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentClue = selectedClues[currentIndex];

  const handleAnswer = (answer) => {
    if (showFeedback) return; // prevent double answers
    const correct = currentClue.mood.toLowerCase() === answer.toLowerCase();
    if (correct) {
      setScore((prev) => prev + 1);
    }
    setSelectedAnswer(answer);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentIndex < roundsLimit - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      onEnd(score, roundsLimit);
    }
  };

  const getCategory = (mood) => {
    if (MOOD_CATEGORIES.Positive.includes(mood)) return "Positive";
    if (MOOD_CATEGORIES.Negative.includes(mood)) return "Negative";
    if (MOOD_CATEGORIES.Neutral.includes(mood)) return "Neutral";
    return "";
  };

  return (
    <div className="game-container">
      <h2 className="game-title">Guess the Mood 🎭</h2>

      <div className="clue-card">
        <p className="clue-text">{currentClue.clue}</p>
      </div>

      <div className="options">
        {MOODS.map((mood) => (
          <button
            key={mood}
            className={`option-btn mood-${mood.toLowerCase()}`}
            onClick={() => handleAnswer(mood)}
            disabled={showFeedback} // disable AFTER answering
          >
            {mood}
          </button>
        ))}
      </div>

      {/* Feedback + Next button */}
      {showFeedback && (
        <div className="feedback">
          {currentClue.mood.toLowerCase() === selectedAnswer?.toLowerCase() ? (
            <p className="correct">
              ✅ Correct! It was <strong>{currentClue.mood}</strong> (
              {getCategory(currentClue.mood)}).
            </p>
          ) : (
            <p className="wrong">
              ❌ Oops! You chose <strong>{selectedAnswer}</strong>.  
              The correct mood was <strong>{currentClue.mood}</strong> (
              {getCategory(currentClue.mood)}).
            </p>
          )}
          <button className="next-btn" onClick={handleNext}>
            Next ➡
          </button>
        </div>
      )}

      <ProgressBar progress={((currentIndex + 1) / roundsLimit) * 100} />
    </div>
  );
}

export default Game;
