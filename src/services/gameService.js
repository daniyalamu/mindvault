import axios from 'axios';

const API_BASE_URL = 'http://13.204.114.228:8080/api';

export const gameService = {
  startGame: async (playerName) => {
    const response = await axios.post(`${API_BASE_URL}/game/start`, {
      playerName
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  },

  getNextQuestion: async (sessionId) => {
    const response = await axios.post(`${API_BASE_URL}/game/next`, {
      sessionId
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  },

  submitAnswer: async (sessionId, questionId, selectedOption) => {
    const response = await axios.post(`${API_BASE_URL}/game/answer`, {
      sessionId,
      questionId,
      selectedOption
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  },

  endGame: async (sessionId) => {
    const response = await axios.post(`${API_BASE_URL}/game/end`, {
      sessionId
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  },

  getScore: async (sessionId) => {
    const response = await axios.post(`${API_BASE_URL}/game/score`, {
      sessionId
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  },

  getAnalysis: async (sessionId) => {
    const response = await axios.post(`${API_BASE_URL}/game/analysis`, {
      sessionId
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }
};
