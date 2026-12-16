import type { AnswersMap, FormDraft, FormQuestion, ValidationErrors } from '../types/form';
import { isChoiceType } from './questionTypes';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const hasErrors = (errors: ValidationErrors) => Object.keys(errors).length > 0;

export const validateDraft = (draft: FormDraft): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!draft.title.trim()) {
    errors.title = 'Form title is required';
  }

  if (draft.questions.length === 0) {
    errors.questions = 'Add at least one question';
  }

  for (const question of draft.questions) {
    const filledOptions = question.options.filter((o) => o.trim());

    if (!question.title.trim()) {
      errors[question.id] = 'Question title is required';
    } else if (isChoiceType(question.type) && filledOptions.length === 0) {
      errors[question.id] = 'Add at least one option';
    } else if (new Set(filledOptions).size !== filledOptions.length) {
      errors[question.id] = 'Options must be unique';
    }
  }

  return errors;
};

export const validateAnswers = (questions: FormQuestion[], answers: AnswersMap): ValidationErrors => {
  const errors: ValidationErrors = {};

  for (const question of questions) {
    const values = (answers[question.id] ?? []).filter((v) => v.trim());

    if (question.required && values.length === 0) {
      errors[question.id] = 'This question is required';
    } else if (question.type === 'DATE' && values.length > 0 && !DATE_PATTERN.test(values[0])) {
      errors[question.id] = 'Enter a valid date';
    }
  }

  return errors;
};
