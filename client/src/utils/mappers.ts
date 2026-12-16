import type { AnswerInput, CreateFormMutationVariables, GetResponsesQuery } from '../api/generated';
import type { AnswersMap, FormDraft, FormQuestion } from '../types/form';
import { isChoiceType } from './questionTypes';

export const toCreateFormVariables = (draft: FormDraft): CreateFormMutationVariables => ({
  title: draft.title.trim(),
  description: draft.description.trim() || null,
  questions: draft.questions.map((q) => ({
    title: q.title.trim(),
    type: q.type,
    required: q.required,
    options: isChoiceType(q.type) ? q.options.map((o) => o.trim()).filter(Boolean) : [],
  })),
});

export const toAnswerInputs = (questions: FormQuestion[], answers: AnswersMap): AnswerInput[] =>
  questions
    .map((question) => {
      const values = (answers[question.id] ?? []).filter((v) => v.trim());
      const ordered =
        question.type === 'CHECKBOX' ? question.options.filter((o) => values.includes(o)) : values;
      return { questionId: question.id, values: ordered };
    })
    .filter((answer) => answer.values.length > 0);

export const formatAnswer = (values: string[] | undefined) =>
  values && values.length > 0 ? values.join(', ') : '—';

export const formatDateTime = (iso: string) => new Date(iso).toLocaleString();

type ResponseItem = GetResponsesQuery['responses'][number];

export interface ResponseView {
  id: string;
  number: number;
  submittedAt: string;
  items: { questionId: string; question: string; answer: string }[];
}

export const toResponseView = (
  questions: FormQuestion[],
  response: ResponseItem,
  index: number,
): ResponseView => ({
  id: response.id,
  number: index + 1,
  submittedAt: formatDateTime(response.createdAt),
  items: questions.map((question) => ({
    questionId: question.id,
    question: question.title,
    answer: formatAnswer(response.answers.find((a) => a.questionId === question.id)?.values),
  })),
});
