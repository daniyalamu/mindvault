import {
  FETCH_SCORE_REQUEST,
  FETCH_SCORE_SUCCESS,
  FETCH_SCORE_FAILURE
} from '../actions/gameActions';

const initialState = {
  playerName: null,
  totalScore: 0,
  totalAttempted: 0,
  correctAnswers: 0,
  wrongAnswers: 0,
  percentage: null,
  finished: false,
  loading: false,
  error: null
};

const scoreReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_SCORE_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_SCORE_SUCCESS:
      return {
        ...state,
        playerName: action.payload.playerName,
        totalScore: action.payload.totalScore,
        totalAttempted: action.payload.totalAttempted,
        correctAnswers: action.payload.correctAnswers,
        wrongAnswers: action.payload.wrongAnswers,
        percentage: action.payload.percentage,
        finished: action.payload.finished,
        loading: false,
        error: null
      };
    case FETCH_SCORE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    default:
      return state;
  }
};

export default scoreReducer;
