export const FETCH_NEXT_QUESTION_REQUEST = 'FETCH_NEXT_QUESTION_REQUEST';
export const FETCH_NEXT_QUESTION_SUCCESS = 'FETCH_NEXT_QUESTION_SUCCESS';
export const FETCH_NEXT_QUESTION_FAILURE = 'FETCH_NEXT_QUESTION_FAILURE';

export const SUBMIT_ANSWER_REQUEST = 'SUBMIT_ANSWER_REQUEST';
export const SUBMIT_ANSWER_SUCCESS = 'SUBMIT_ANSWER_SUCCESS';
export const SUBMIT_ANSWER_FAILURE = 'SUBMIT_ANSWER_FAILURE';

export const fetchNextQuestionRequest = (sessionId) => ({
  type: FETCH_NEXT_QUESTION_REQUEST,
  payload: { sessionId }
});

export const fetchNextQuestionSuccess = (questionData) => ({
  type: FETCH_NEXT_QUESTION_SUCCESS,
  payload: questionData
});

export const fetchNextQuestionFailure = (error) => ({
  type: FETCH_NEXT_QUESTION_FAILURE,
  payload: error
});

export const submitAnswerRequest = (sessionId, questionId, selectedOption) => ({
  type: SUBMIT_ANSWER_REQUEST,
  payload: { sessionId, questionId, selectedOption }
});

export const submitAnswerSuccess = (data) => ({
  type: SUBMIT_ANSWER_SUCCESS,
  payload: data
});

export const submitAnswerFailure = (error) => ({
  type: SUBMIT_ANSWER_FAILURE,
  payload: error
});