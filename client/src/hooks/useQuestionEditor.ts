import { useAppDispatch } from '../app/hooks';
import {
  optionAdded,
  optionChanged,
  optionRemoved,
  questionMoved,
  questionRemoved,
  questionRequiredToggled,
  questionTitleChanged,
  questionTypeChanged,
} from '../features/builder/builderSlice';
import type { QuestionType } from '../types/form';

export const useQuestionEditor = (id: string) => {
  const dispatch = useAppDispatch();

  return {
    changeTitle: (title: string) => dispatch(questionTitleChanged({ id, title })),
    changeType: (type: string) => dispatch(questionTypeChanged({ id, type: type as QuestionType })),
    toggleRequired: () => dispatch(questionRequiredToggled(id)),
    moveUp: () => dispatch(questionMoved({ id, direction: -1 })),
    moveDown: () => dispatch(questionMoved({ id, direction: 1 })),
    remove: () => dispatch(questionRemoved(id)),
    addOption: () => dispatch(optionAdded(id)),
    changeOption: (index: number, value: string) => dispatch(optionChanged({ id, index, value })),
    removeOption: (index: number) => dispatch(optionRemoved({ id, index })),
  };
};
