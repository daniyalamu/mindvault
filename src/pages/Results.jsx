import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchScoreRequest, fetchAnalysisRequest } from "../store/actions/gameActions";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Results.css";

const Results = () => {
  const dispatch = useDispatch();
  const { sessionId } = useSelector((state) => state.game);
  const scoreData = useSelector((state) => state.score);
  const analysisData = useSelector((state) => state.analysis);
  const [activeView, setActiveView] = useState(null);

  const handleShowScore = () => {
    setActiveView('score');
    dispatch(fetchScoreRequest(sessionId));
  };

  const handleShowAnalysis = () => {
    setActiveView('analysis');
    dispatch(fetchAnalysisRequest(sessionId));
  };

  if (!activeView) {
    return (
      <div className="results-container d-flex flex-column justify-content-center align-items-center">
        <div className="results-card text-center p-5">
          <h2 className="mb-4" style={{ color: '#0a436a' }}>🎉 Quiz Completed!</h2>
          <p className="mb-5" style={{ color: '#0a436a' }}>View your performance:</p>
          <div className="d-flex gap-4 justify-content-center">
            <button
              className="btn btn-primary btn-lg px-5 py-3"
              onClick={handleShowScore}
            >
              📊 Score
            </button>
            <button
              className="btn btn-info btn-lg px-5 py-3"
              onClick={handleShowAnalysis}
            >
              📈 Analysis
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (activeView === 'score') {
    if (scoreData.loading) {
      return (
        <div className="results-container d-flex justify-content-center align-items-center">
          <div className="spinner-border" style={{ color: '#0a436a' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      );
    }

    return (
      <div className="results-container d-flex flex-column justify-content-center align-items-center">
        <div className="results-card p-5">
          <h2 className="text-center mb-4" style={{ color: '#0a436a' }}>📊 Your Score</h2>
          <div className="score-details">
            <div className="score-item mb-3">
              <span className="label">Player:</span>
              <span className="value fw-bold">{scoreData.playerName}</span>
            </div>
            <div className="score-item mb-3">
              <span className="label">Total Score:</span>
              <span className="value fw-bold text-primary">{scoreData.totalScore}</span>
            </div>
            <div className="score-item mb-3">
              <span className="label">Total Attempted:</span>
              <span className="value">{scoreData.totalAttempted}</span>
            </div>
            <div className="score-item mb-3">
              <span className="label">Correct Answers:</span>
              <span className="value text-success">{scoreData.correctAnswers}</span>
            </div>
            <div className="score-item mb-3">
              <span className="label">Wrong Answers:</span>
              <span className="value text-danger">{scoreData.wrongAnswers}</span>
            </div>
            <div className="score-item mb-3">
              <span className="label">Percentage:</span>
              <span className="value fw-bold text-info">{scoreData.percentage}</span>
            </div>
          </div>
          <div className="d-flex gap-3 mt-4">
            <button
              className="btn btn-secondary"
              onClick={() => setActiveView(null)}
            >
              ← Back
            </button>
            <button
              className="btn btn-info"
              onClick={handleShowAnalysis}
            >
              View Analysis
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (activeView === 'analysis') {
    if (analysisData.loading) {
      return (
        <div className="results-container d-flex justify-content-center align-items-center">
          <div className="spinner-border" style={{ color: '#0a436a' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      );
    }

    return (
      <div className="results-container d-flex flex-column align-items-center">
        <div className="results-card p-4" style={{ marginTop: '1rem' }}>
          <h2 className="text-center mb-4" style={{ color: '#0a436a' }}>📈 Detailed Analysis</h2>
          <div className="mb-4">
            <p><strong>Player:</strong> {analysisData.playerName}</p>
            <p><strong>Total Score:</strong> {analysisData.totalScore}</p>
          </div>
          
          <div className="analysis-list">
            {analysisData.attempts.map((attempt, index) => (
              <div
                key={attempt.questionId}
                className={`analysis-item card mb-3 p-3 ${attempt.isCorrect ? 'border-success' : 'border-danger'}`}
              >
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h5 className="mb-0">Question {index + 1}</h5>
                  <span className={`badge ${attempt.isCorrect ? 'bg-success' : 'bg-danger'}`}>
                    {attempt.isCorrect ? '✓ Correct' : '✗ Wrong'}
                  </span>
                </div>
                <p className="fw-bold">{attempt.questionText}</p>
                <div className="options mt-2">
                  {Object.entries(attempt.options).map(([key, value]) => {
                    const optionNum = parseInt(key);
                    const isChosen = optionNum === attempt.chosenOption;
                    const isCorrect = optionNum === attempt.correctOption;
                    
                    let className = 'option-display p-2 mb-1 rounded';
                    if (isCorrect) className += ' bg-success text-white';
                    else if (isChosen) className += ' bg-danger text-white';
                    else className += ' bg-light';
                    
                    return (
                      <div key={key} className={className}>
                        {optionNum}. {value}
                        {isCorrect && ' ✓'}
                        {isChosen && !isCorrect && ' (Your answer)'}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2">
                  <small className="text-muted">Category: {attempt.category}</small>
                </div>
              </div>
            ))}
          </div>
          
          <div className="d-flex gap-3 mt-4">
            <button
              className="btn btn-secondary"
              onClick={() => setActiveView(null)}
            >
              ← Back
            </button>
            <button
              className="btn btn-primary"
              onClick={handleShowScore}
            >
              View Score
            </button>
          </div>
        </div>
      </div>
    );
  }
};

export default Results;
