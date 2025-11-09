import { call, put, takeLatest } from 'redux-saga/effects';
import { gameService } from '../services/gameService';
import {
  GAME_START_REQUEST,
  startGameSuccess,
  startGameFailure,
  GAME_END_REQUEST,
  endGameSuccess,
  endGameFailure,
  FETCH_SCORE_REQUEST,
  fetchScoreSuccess,
  fetchScoreFailure,
  FETCH_ANALYSIS_REQUEST,
  fetchAnalysisSuccess,
  fetchAnalysisFailure
} from '../store/actions/gameActions';

function* startGameSaga(action) {
  try {
    const response = yield call(gameService.startGame, action.payload.playerName);
    yield put(startGameSuccess(response));
  } catch (error) {
    yield put(startGameFailure(error.message || 'Failed to start game'));
  }
}

function* endGameSaga(action) {
  try {
    const response = yield call(gameService.endGame, action.payload.sessionId);
    yield put(endGameSuccess(response));
  } catch (error) {
    yield put(endGameFailure(error.message || 'Failed to end game'));
  }
}

function* fetchScoreSaga(action) {
  try {
    const response = yield call(gameService.getScore, action.payload.sessionId);
    yield put(fetchScoreSuccess(response));
  } catch (error) {
    yield put(fetchScoreFailure(error.message || 'Failed to fetch score'));
  }
}

function* fetchAnalysisSaga(action) {
  try {
    const response = yield call(gameService.getAnalysis, action.payload.sessionId);
    yield put(fetchAnalysisSuccess(response));
  } catch (error) {
    yield put(fetchAnalysisFailure(error.message || 'Failed to fetch analysis'));
  }
}

export function* watchGameSaga() {
  yield takeLatest(GAME_START_REQUEST, startGameSaga);
  yield takeLatest(GAME_END_REQUEST, endGameSaga);
  yield takeLatest(FETCH_SCORE_REQUEST, fetchScoreSaga);
  yield takeLatest(FETCH_ANALYSIS_REQUEST, fetchAnalysisSaga);
}
