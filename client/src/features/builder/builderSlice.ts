import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { DraftQuestion, FormDraft, QuestionType } from '../../types/form';
import { isChoiceType } from '../../utils/questionTypes';

export const createDraftQuestion = (type: QuestionType): DraftQuestion => ({
  id: nanoid(),
  title: '',
  type,
  options: isChoiceType(type) ? ['Option 1'] : [],
  required: false,
});

const initialState: FormDraft = {
  title: '',
  description: '',
  questions: [],
};

const findQuestion = (state: FormDraft, id: string) => state.questions.find((q) => q.id === id);

const builderSlice = createSlice({
  name: 'builder',
  initialState,
  reducers: {
    titleChanged(state, action: PayloadAction<string>) {
      state.title = action.payload;
    },
    descriptionChanged(state, action: PayloadAction<string>) {
      state.description = action.payload;
    },
    questionAdded(state, action: PayloadAction<QuestionType>) {
      state.questions.push(createDraftQuestion(action.payload));
    },
    questionRemoved(state, action: PayloadAction<string>) {
      state.questions = state.questions.filter((q) => q.id !== action.payload);
    },
    questionTitleChanged(state, action: PayloadAction<{ id: string; title: string }>) {
      const question = findQuestion(state, action.payload.id);
      if (question) {
        question.title = action.payload.title;
      }
    },
    questionTypeChanged(state, action: PayloadAction<{ id: string; type: QuestionType }>) {
      const question = findQuestion(state, action.payload.id);
      if (!question) {
        return;
      }
      question.type = action.payload.type;
      if (!isChoiceType(question.type)) {
        question.options = [];
      } else if (question.options.length === 0) {
        question.options = ['Option 1'];
      }
    },
    questionRequiredToggled(state, action: PayloadAction<string>) {
      const question = findQuestion(state, action.payload);
      if (question) {
        question.required = !question.required;
      }
    },
    questionMoved(state, action: PayloadAction<{ id: string; direction: -1 | 1 }>) {
      const from = state.questions.findIndex((q) => q.id === action.payload.id);
      const to = from + action.payload.direction;
      if (from === -1 || to < 0 || to >= state.questions.length) {
        return;
      }
      const [question] = state.questions.splice(from, 1);
      state.questions.splice(to, 0, question);
    },
    optionAdded(state, action: PayloadAction<string>) {
      const question = findQuestion(state, action.payload);
      if (question) {
        question.options.push(`Option ${question.options.length + 1}`);
      }
    },
    optionChanged(state, action: PayloadAction<{ id: string; index: number; value: string }>) {
      const question = findQuestion(state, action.payload.id);
      if (question) {
        question.options[action.payload.index] = action.payload.value;
      }
    },
    optionRemoved(state, action: PayloadAction<{ id: string; index: number }>) {
      const question = findQuestion(state, action.payload.id);
      if (question && question.options.length > 1) {
        question.options.splice(action.payload.index, 1);
      }
    },
    builderReset() {
      return initialState;
    },
  },
});

export const {
  titleChanged,
  descriptionChanged,
  questionAdded,
  questionRemoved,
  questionTitleChanged,
  questionTypeChanged,
  questionRequiredToggled,
  questionMoved,
  optionAdded,
  optionChanged,
  optionRemoved,
  builderReset,
} = builderSlice.actions;

export default builderSlice.reducer;
