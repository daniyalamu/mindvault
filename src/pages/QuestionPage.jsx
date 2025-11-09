import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNextQuestionRequest, submitAnswerRequest } from "../store/actions/questionAction";
import { endGameRequest } from "../store/actions/gameActions";
import "bootstrap/dist/css/bootstrap.min.css";
import "./QuestionPage.css";

const QuestionPage = ({ onQuizEnd }) => {
  const dispatch = useDispatch();
  const { sessionId, finished } = useSelector((state) => state.game);
  const { questionId, questionText, optionA, optionB, optionC, optionD, loading, submitting, error } = useSelector((state) => state.question);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    if (finished && onQuizEnd) {
      onQuizEnd();
    }
  }, [finished, onQuizEnd]);

  useEffect(() => {
    if (sessionId) {
      dispatch(fetchNextQuestionRequest(sessionId));
    }
  }, [dispatch, sessionId]);

  const handleOptionSelect = (index) => {
    setSelectedOption(index);
  };

  const handleNext = () => {
    if (selectedOption === null) {
      alert('Please select an option before proceeding');
      return;
    }
    dispatch(submitAnswerRequest(sessionId, questionId, selectedOption + 1));
    setSelectedOption(null);
  };

  const handleEndQuiz = () => {
    if (window.confirm('Are you sure you want to end the quiz?')) {
      dispatch(endGameRequest(sessionId));
    }
  };

  const questionData = { questionText, optionA, optionB, optionC, optionD };

  if (loading || submitting) {
    return (
      <div className="question-container d-flex justify-content-center align-items-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">{submitting ? 'Submitting...' : 'Loading...'}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="question-container d-flex flex-column justify-content-between align-items-center">
      <div className="question-card text-center">
        <h3 className="question-text">{questionText}</h3>
        {error && <div className="alert alert-danger mt-3">{error}</div>}

        <div className="options-container mt-4">
          {Object.entries(questionData)
            .filter(([key]) => key.startsWith('option'))
            .map(([optionKey, option], index) => (
              <button
                key={optionKey}
                className={`btn option-btn w-100 mb-3 ${selectedOption === index ? "selected" : ""}`}
                onClick={() => handleOptionSelect(index)}
              >
                {option}
              </button>
            ))}
        </div>
      </div>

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
          disabled={submitting || selectedOption === null}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default QuestionPage;
