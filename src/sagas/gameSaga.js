import { call, put, takeLatest } from 'redux-saga/effects';
import { gameService } from '../services/gameService';
import {
  GAME_START_REQUEST,
  startGameSuccess,
  startGameFailure
} from '../store/actions/gameActions';

function* startGameSaga(action) {
  try {
    const response = yield call(gameService.startGame, action.payload.playerName);
    yield put(startGameSuccess(response));
  } catch (error) {
    yield put(startGameFailure(error.message || 'Failed to start game'));
  }
}

export function* watchGameSaga() {
  yield takeLatest(GAME_START_REQUEST, startGameSaga);
}
