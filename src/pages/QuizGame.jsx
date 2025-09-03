import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const quizQuestions = [
  {
    question: 'What is React primarily used for?',
    options: [
      'Backend development',
      'UI building',
      'Database management',
      'Networking',
    ],
    answer: 1,
  },
  {
    question: 'Which hook is used to manage state in functional components?',
    options: ['useEffect', 'useState', 'useContext', 'useReducer'],
    answer: 1,
  },
  {
    question: 'What is JSX?',
    options: [
      'A JavaScript extension syntax for writing HTML-like code',
      'A database query language',
      'A CSS preprocessor',
      'A JavaScript testing framework',
    ],
    answer: 0,
  },
  {
    question: 'How do you pass data between React components?',
    options: [
      'Using props',
      'Using SQL',
      'Using APIs',
      'Using loops',
    ],
    answer: 0,
  },
  {
    question: 'What command creates a new React app?',
    options: [
      'npm create-react-app',
      'npm start react',
      'npx create-react-app',
      'npm install react',
    ],
    answer: 2,
  },
];

const QuizGame = () => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const handleOptionClick = (index) => {
    if (selected !== null) return; // prevent multiple selection

    setSelected(index);

    if (index === quizQuestions[current].answer) {
      setScore(score + 1);
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }

    // Move to next question after delay
    setTimeout(() => {
      setSelected(null);
      setFeedback(null);
      if (current + 1 < quizQuestions.length) {
        setCurrent(current + 1);
      } else {
        setShowScore(true);
      }
    }, 1500);
  };

  const handleRetry = () => {
    setCurrent(0);
    setScore(0);
    setShowScore(false);
    setSelected(null);
    setFeedback(null);
  };

  const progressPercent = ((current) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white px-6 py-16 flex flex-col items-center">
      <h1
        className="text-4xl font-extrabold mb-10"
        data-aos="fade-down"
      >
        🧠 ReactVerse Quiz Challenge
      </h1>

      <div className="w-full max-w-3xl bg-white bg-opacity-10 rounded-xl shadow-lg p-8" data-aos="zoom-in">
        {showScore ? (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">
              Your Score: {score} / {quizQuestions.length}
            </h2>
            <p className="mb-8 text-lg">
              {score === quizQuestions.length
                ? "🎉 Perfect score! You're a React master!"
                : score >= quizQuestions.length / 2
                ? "👍 Great job! Keep learning and practicing."
                : "🤔 Keep going! Practice makes perfect."}
            </p>
            <button
              onClick={handleRetry}
              className="bg-cyan-400 text-blue-900 px-6 py-3 rounded-full font-semibold hover:bg-cyan-500 transition"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-3 mb-6 overflow-hidden">
              <div
                className="bg-cyan-400 h-3 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Question */}
            <h2 className="text-2xl font-semibold mb-6">
              {quizQuestions[current].question}
            </h2>

            {/* Options */}
            <div className="grid grid-cols-1 gap-4">
              {quizQuestions[current].options.map((option, i) => {
                const isCorrect = i === quizQuestions[current].answer;
                const isSelected = i === selected;

                let bgColor = 'bg-white bg-opacity-20 hover:bg-white hover:bg-opacity-30';
                if (selected !== null) {
                  if (isSelected && isCorrect && feedback === 'correct') {
                    bgColor = 'bg-green-500 text-white font-bold';
                  } else if (isSelected && !isCorrect && feedback === 'incorrect') {
                    bgColor = 'bg-red-500 text-white font-bold';
                  } else if (isCorrect) {
                    bgColor = 'bg-green-500 text-white font-bold';
                  } else {
                    bgColor = 'bg-white bg-opacity-10';
                  }
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleOptionClick(i)}
                    disabled={selected !== null}
                    className={`${bgColor} rounded-lg px-6 py-3 text-left transition`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default QuizGame;
