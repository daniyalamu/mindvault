import {
  FETCH_ANALYSIS_REQUEST,
  FETCH_ANALYSIS_SUCCESS,
  FETCH_ANALYSIS_FAILURE
} from '../actions/gameActions';

const initialState = {
  playerName: null,
  totalScore: 0,
  attempts: [],
  loading: false,
  error: null
};

const analysisReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_ANALYSIS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_ANALYSIS_SUCCESS:
      return {
        ...state,
        playerName: action.payload.playerName,
        totalScore: action.payload.totalScore,
        attempts: action.payload.attempts,
        loading: false,
        error: null
      };
    case FETCH_ANALYSIS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    default:
      return state;
  }
};

export default analysisReducer;
