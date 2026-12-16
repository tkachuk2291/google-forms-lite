import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AnswersMap } from '../../types/form';

interface FillerState {
  answers: AnswersMap;
}

const initialState: FillerState = {
  answers: {},
};

const fillerSlice = createSlice({
  name: 'filler',
  initialState,
  reducers: {
    answerChanged(state, action: PayloadAction<{ questionId: string; value: string }>) {
      state.answers[action.payload.questionId] = [action.payload.value];
    },
    optionToggled(state, action: PayloadAction<{ questionId: string; option: string }>) {
      const { questionId, option } = action.payload;
      const current = state.answers[questionId] ?? [];
      state.answers[questionId] = current.includes(option)
        ? current.filter((value) => value !== option)
        : [...current, option];
    },
    fillerReset() {
      return initialState;
    },
  },
});

export const { answerChanged, optionToggled, fillerReset } = fillerSlice.actions;

export default fillerSlice.reducer;
