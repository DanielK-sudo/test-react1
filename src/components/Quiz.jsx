import React, { useState } from "react";
import "./Quiz.css";

export default function Quiz({ questions }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (index) => {
    setSelected(index);

    // Показываем ответ на 1.5 секунды, потом переходим к следующему
    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion((prev) => prev + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1500);
  };

  if (finished) {
    return <h2 className="quiz-end">Викторина завершена!</h2>;
  }

  const { question, answers, correctIndex } = questions[currentQuestion];

  return (
    <div className="quiz">
      <h2 className="quiz-question">{question}</h2>
      <ul className="quiz-list">
        {answers.map((answer, index) => (
          <li key={index}>
            <button
              className={`quiz-btn ${
                selected === index
                  ? index === correctIndex
                    ? "correct"
                    : "wrong"
                  : ""
              }`}
              onClick={() => handleAnswer(index)}
              disabled={selected !== null}
            >
              {answer}
            </button>
          </li>
        ))}
      </ul>
      {selected !== null && (
        <p
          className={`quiz-message ${
            selected === correctIndex ? "text-correct" : "text-wrong"
          }`}
        >
          {selected === correctIndex ? "ПРАВИЛЬНО!" : "НЕПРАВИЛЬНО!"}
        </p>
      )}
    </div>
  );
}
