import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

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
  }
};
