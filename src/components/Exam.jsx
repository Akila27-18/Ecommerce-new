import React, { useEffect, useState } from "react";
import "../App.css";

export default function Exam({ questions, onSubmit }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Auto save every 30s
  useEffect(() => {
    const autosave = setInterval(() => {
      console.log("Auto-saving answers...", answers);
    }, 30000);
    return () => clearInterval(autosave);
  }, [answers]);

  const handleAnswer = (e) => {
    setAnswers({ ...answers, [currentQ]: e.target.value });
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setTimeLeft(30);
    }
  };

  const prevQuestion = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
      setTimeLeft(30);
    }
  };

  const submitExam = () => {
    onSubmit(answers);
  };

  return (
    <div className="exam-container">
      <div className="question-box">
        <h3>{questions[currentQ].question}</h3>
        {questions[currentQ].options.map((opt, idx) => (
          <label key={idx}>
            <input
              type="radio"
              name={`q-${currentQ}`}
              value={opt}
              checked={answers[currentQ] === opt}
              onChange={handleAnswer}
            />
            {opt}
          </label>
        ))}
      </div>

      <div className="controls">
        <button onClick={prevQuestion} disabled={currentQ === 0}>Prev</button>
        <span>Time left: {timeLeft}s</span>
        <button onClick={nextQuestion} disabled={currentQ === questions.length - 1}>Next</button>
      </div>

      <div className="submit">
        <button onClick={submitExam}>Submit Exam</button>
      </div>
    </div>
  );
}
