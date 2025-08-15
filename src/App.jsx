import React from "react";
import Quiz from "./components/Quiz";

function App() {
  const questions = [
    {
      question: "Какой язык используется в React?",
      answers: ["Python", "JavaScript", "C++", "Java"],
      correctIndex: 1,
    },
    {
      question: "Какой хук используется для состояния в React?",
      answers: ["useFetch", "useState", "useEffect", "useContext"],
      correctIndex: 1,
    },
    {
      question: "Какой командой создают новый проект на Vite?",
      answers: [
        "npm start vite",
        "npm create vite@latest",
        "npm run vite",
        "vite new",
      ],
      correctIndex: 1,
    },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <Quiz questions={questions} />
    </div>
  );
}

export default App;
