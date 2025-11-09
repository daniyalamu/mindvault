import { call, put, takeLatest } from 'redux-saga/effects';
import { gameService } from '../services/gameService';
import {
  FETCH_NEXT_QUESTION_REQUEST,
  fetchNextQuestionSuccess,
  fetchNextQuestionFailure,
  SUBMIT_ANSWER_REQUEST,
  submitAnswerSuccess,
  submitAnswerFailure,
  fetchNextQuestionRequest
} from '../store/actions/questionAction';

function* fetchNextQuestionSaga(action) {
  try {
    const response = yield call(gameService.getNextQuestion, action.payload.sessionId);
    yield put(fetchNextQuestionSuccess(response));
  } catch (error) {
    yield put(fetchNextQuestionFailure(error.message || 'Failed to fetch question'));
  }
}

function* submitAnswerSaga(action) {
  try {
    const { sessionId, questionId, selectedOption } = action.payload;
    const response = yield call(gameService.submitAnswer, sessionId, questionId, selectedOption);
    yield put(submitAnswerSuccess(response));
    yield put(fetchNextQuestionRequest(sessionId));
  } catch (error) {
    yield put(submitAnswerFailure(error.message || 'Failed to submit answer'));
  }
}

export function* watchQuestionSaga() {
  yield takeLatest(FETCH_NEXT_QUESTION_REQUEST, fetchNextQuestionSaga);
  yield takeLatest(SUBMIT_ANSWER_REQUEST, submitAnswerSaga);
}
