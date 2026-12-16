import type { GetFormQuery, GetFormsQuery, QuestionType } from '../api/generated';

export type { QuestionType };

export type FormSummary = GetFormsQuery['forms'][number];

export type FormDetails = NonNullable<GetFormQuery['form']>;

export type FormQuestion = FormDetails['questions'][number];

export interface DraftQuestion {
  id: string;
  title: string;
  type: QuestionType;
  options: string[];
  required: boolean;
}

export interface FormDraft {
  title: string;
  description: string;
  questions: DraftQuestion[];
}

export type AnswersMap = Record<string, string[]>;

export type ValidationErrors = Record<string, string>;
