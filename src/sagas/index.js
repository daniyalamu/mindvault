import { all } from 'redux-saga/effects';
import { watchGameSaga } from './gameSaga';
import { watchQuestionSaga } from './questionSaga';

export default function* rootSaga() {
  yield all([
    watchGameSaga(),
    watchQuestionSaga()
  ]);
}
