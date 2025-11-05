import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./QuestionPage.css";

const QuestionPage = () => {
  // Sample question (replace later with backend data)
  const questionData = {
    question: "Which of the following is not a Java feature?",
    options: [
      "Object-oriented",
      "Use of pointers",
      "Portable",
      "Dynamic and Extensible",
    ],
  };

  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionSelect = (index) => {
    setSelectedOption(index);
  };

  const handleNext = () => {
    console.log("Next Question →");
  };

  const handleEndQuiz = () => {
    console.log("Quiz Ended 🚀");
  };

  return (
    <div className="question-container d-flex flex-column justify-content-between align-items-center">
      <div className="question-card text-center">
        <h3 className="question-text">{questionData.question}</h3>

        <div className="options-container mt-4">
          {questionData.options.map((option, index) => (
            <button
              key={index}
              className={`btn option-btn w-100 mb-3 ${
                selectedOption === index ? "selected" : ""
              }`}
              onClick={() => handleOptionSelect(index)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Button row with reversed position */}
      <div className="button-row d-flex justify-content-between w-100 px-5 pb-4">
        <button
          className="btn btn-danger px-4 py-2 fw-bold"
          onClick={handleEndQuiz}
        >
          End Quiz
        </button>

        <button
          className="btn btn-secondary px-4 py-2 fw-bold"
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default QuestionPage;
