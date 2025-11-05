import { all } from 'redux-saga/effects';
import { watchGameSaga } from './gameSaga';

export default function* rootSaga() {
  yield all([
    watchGameSaga()
  ]);
}
