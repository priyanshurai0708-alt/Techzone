import React, { useState } from 'react';
import { Gift, Trophy } from 'lucide-react';

const TechQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const questions = [
    {
      question: "Which processor family belongs to Intel?",
      options: ["Ryzen", "Core", "Snapdragon", "Exynos"],
      answer: "Core"
    },
    {
      question: "What does RAM stand for?",
      options: ["Read Access Memory", "Random Access Memory", "Run All Memory", "Real Active Memory"],
      answer: "Random Access Memory"
    },
    {
      question: "Which brand is known for the 'Galaxy' series?",
      options: ["Apple", "Samsung", "Xiaomi", "OnePlus"],
      answer: "Samsung"
    },
    {
      question: "What is the refresh rate measured in?",
      options: ["Hertz (Hz)", "Watts (W)", "Volts (V)", "Pixels (px)"],
      answer: "Hertz (Hz)"
    }
  ];

  const handleAnswerOptionClick = (selectedOption) => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2 dark:text-white">
          <Trophy className="text-yellow-500" /> Tech Quiz Zone
        </h1>
        <p className="text-gray-500 dark:text-gray-400">Test your tech knowledge and win Tech Coins!</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden p-8">
        {showScore ? (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4 dark:text-white">Quiz Completed!</h2>
            <div className="text-5xl font-bold text-primary mb-6">
              {score} / {questions.length}
            </div>
            <p className="mb-8 text-lg dark:text-gray-300">
              You earned <span className="font-bold text-yellow-500">{score * 50} Tech Coins</span>!
            </p>
            <button 
              onClick={resetQuiz}
              className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
            >
              Play Again
            </button>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>Question {currentQuestion + 1}/{questions.length}</span>
                <span>Score: {score}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div 
                  className="bg-primary h-2.5 rounded-full transition-all duration-300" 
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-6 dark:text-white">
              {questions[currentQuestion].question}
            </h3>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswerOptionClick(option)}
                  className="w-full text-left p-4 border rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all dark:border-gray-700 dark:text-white dark:hover:bg-gray-700"
                >
                  {option}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg p-6 text-white flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Daily Deal</h3>
            <p className="text-sm opacity-90">Get 10% off if you score 100%</p>
          </div>
          <Gift size={32} />
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg p-6 text-white flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Tech Coins Balance</h3>
            <p className="text-sm opacity-90">Current Balance: 0</p>
          </div>
          <div className="text-2xl font-bold">🪙 0</div>
        </div>
      </div>
    </div>
  );
};

export default TechQuiz;