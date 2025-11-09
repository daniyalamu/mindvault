import {
  FETCH_NEXT_QUESTION_REQUEST,
  FETCH_NEXT_QUESTION_SUCCESS,
  FETCH_NEXT_QUESTION_FAILURE,
  SUBMIT_ANSWER_REQUEST,
  SUBMIT_ANSWER_SUCCESS,
  SUBMIT_ANSWER_FAILURE
} from '../actions/questionAction';

const initialState = {
  questionId: null,
  questionText: '',
  optionA: '',
  optionB: '',
  optionC: '',
  optionD: '',
  loading: false,
  submitting: false,
  error: null
};

const questionReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_NEXT_QUESTION_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_NEXT_QUESTION_SUCCESS:
      return {
        ...state,
        questionId: action.payload.id,
        questionText: action.payload.questionText,
        optionA: action.payload.optionA,
        optionB: action.payload.optionB,
        optionC: action.payload.optionC,
        optionD: action.payload.optionD,
        loading: false,
        error: null
      };
    case FETCH_NEXT_QUESTION_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case SUBMIT_ANSWER_REQUEST:
      return {
        ...state,
        submitting: true,
        error: null
      };
    case SUBMIT_ANSWER_SUCCESS:
      return {
        ...state,
        submitting: false,
        error: null
      };
    case SUBMIT_ANSWER_FAILURE:
      return {
        ...state,
        submitting: false,
        error: action.payload
      };
    default:
      return state;
  }
};

export default questionReducer;
