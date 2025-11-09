import { combineReducers } from 'redux';
import gameReducer from './gameReducer';
import questionReducer from './questionReducer';
import scoreReducer from './scoreReducer';
import analysisReducer from './analysisReducer';

const rootReducer = combineReducers({
  game: gameReducer,
  question: questionReducer,
  score: scoreReducer,
  analysis: analysisReducer
});

export default rootReducer;
