import type { QuestionType } from '../types/form';

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  TEXT: 'Text',
  MULTIPLE_CHOICE: 'Multiple choice',
  CHECKBOX: 'Checkboxes',
  DATE: 'Date',
};

export const QUESTION_TYPES = Object.keys(QUESTION_TYPE_LABELS) as QuestionType[];

export const isChoiceType = (type: QuestionType) => type === 'MULTIPLE_CHOICE' || type === 'CHECKBOX';
