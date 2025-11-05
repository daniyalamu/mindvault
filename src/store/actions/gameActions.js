export const GAME_START_REQUEST = 'GAME_START_REQUEST';
export const GAME_START_SUCCESS = 'GAME_START_SUCCESS';
export const GAME_START_FAILURE = 'GAME_START_FAILURE';

export const startGameRequest = (playerName) => ({
  type: GAME_START_REQUEST,
  payload: { playerName }
});

export const startGameSuccess = (gameData) => ({
  type: GAME_START_SUCCESS,
  payload: gameData
});

export const startGameFailure = (error) => ({
  type: GAME_START_FAILURE,
  payload: error
});
