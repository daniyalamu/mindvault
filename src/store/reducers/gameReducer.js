import {
  GAME_START_REQUEST,
  GAME_START_SUCCESS,
  GAME_START_FAILURE
} from '../actions/gameActions';

const initialState = {
  sessionId: null,
  playerName: null,
  score: 0,
  currentQuestionIndex: 0,
  finished: false,
  startedAt: null,
  endedAt: null,
  loading: false,
  error: null
};

const gameReducer = (state = initialState, action) => {
  switch (action.type) {
    case GAME_START_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case GAME_START_SUCCESS:
      return {
        ...state,
        sessionId: action.payload.id,
        playerName: action.payload.playerName,
        score: action.payload.score,
        currentQuestionIndex: action.payload.currentQuestionIndex,
        finished: action.payload.finished,
        startedAt: action.payload.startedAt,
        endedAt: action.payload.endedAt,
        loading: false,
        error: null
      };
    case GAME_START_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    default:
      return state;
  }
};

export default gameReducer;
