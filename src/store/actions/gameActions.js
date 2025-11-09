export const GAME_START_REQUEST = 'GAME_START_REQUEST';
export const GAME_START_SUCCESS = 'GAME_START_SUCCESS';
export const GAME_START_FAILURE = 'GAME_START_FAILURE';

export const GAME_END_REQUEST = 'GAME_END_REQUEST';
export const GAME_END_SUCCESS = 'GAME_END_SUCCESS';
export const GAME_END_FAILURE = 'GAME_END_FAILURE';

export const FETCH_SCORE_REQUEST = 'FETCH_SCORE_REQUEST';
export const FETCH_SCORE_SUCCESS = 'FETCH_SCORE_SUCCESS';
export const FETCH_SCORE_FAILURE = 'FETCH_SCORE_FAILURE';

export const FETCH_ANALYSIS_REQUEST = 'FETCH_ANALYSIS_REQUEST';
export const FETCH_ANALYSIS_SUCCESS = 'FETCH_ANALYSIS_SUCCESS';
export const FETCH_ANALYSIS_FAILURE = 'FETCH_ANALYSIS_FAILURE';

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

export const endGameRequest = (sessionId) => ({
  type: GAME_END_REQUEST,
  payload: { sessionId }
});

export const endGameSuccess = (data) => ({
  type: GAME_END_SUCCESS,
  payload: data
});

export const endGameFailure = (error) => ({
  type: GAME_END_FAILURE,
  payload: error
});

export const fetchScoreRequest = (sessionId) => ({
  type: FETCH_SCORE_REQUEST,
  payload: { sessionId }
});

export const fetchScoreSuccess = (scoreData) => ({
  type: FETCH_SCORE_SUCCESS,
  payload: scoreData
});

export const fetchScoreFailure = (error) => ({
  type: FETCH_SCORE_FAILURE,
  payload: error
});

export const fetchAnalysisRequest = (sessionId) => ({
  type: FETCH_ANALYSIS_REQUEST,
  payload: { sessionId }
});

export const fetchAnalysisSuccess = (analysisData) => ({
  type: FETCH_ANALYSIS_SUCCESS,
  payload: analysisData
});

export const fetchAnalysisFailure = (error) => ({
  type: FETCH_ANALYSIS_FAILURE,
  payload: error
});
