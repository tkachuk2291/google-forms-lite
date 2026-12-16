import { randomUUID } from 'node:crypto';
import { GraphQLError } from 'graphql';
import type { Store } from './store';
import type { AnswerInput, Form, Question, QuestionInput, Response } from './types';

const CHOICE_TYPES = ['MULTIPLE_CHOICE', 'CHECKBOX'];

const toQuestion = (input: QuestionInput): Question => {
  const title = input.title.trim();
  if (!title) {
    throw new GraphQLError('Question title is required');
  }

  const isChoice = CHOICE_TYPES.includes(input.type);
  const options = isChoice ? (input.options ?? []).map((o) => o.trim()).filter(Boolean) : [];

  if (isChoice && options.length === 0) {
    throw new GraphQLError(`Question "${title}" needs at least one option`);
  }

  return {
    id: randomUUID(),
    title,
    type: input.type,
    options,
    required: input.required ?? false,
  };
};

const checkAnswers = (form: Form, answers: AnswerInput[]) => {
  for (const question of form.questions) {
    const answer = answers.find((a) => a.questionId === question.id);
    const hasValue = answer?.values.some((v) => v.trim() !== '') ?? false;

    if (question.required && !hasValue) {
      throw new GraphQLError(`Question "${question.title}" is required`);
    }
  }

  for (const answer of answers) {
    if (!form.questions.some((q) => q.id === answer.questionId)) {
      throw new GraphQLError(`Unknown question id: ${answer.questionId}`);
    }
  }
};

export const createResolvers = (store: Store) => ({
  Query: {
    forms: () => store.forms,
    form: (_: unknown, args: { id: string }) => store.forms.find((f) => f.id === args.id) ?? null,
    responses: (_: unknown, args: { formId: string }) =>
      store.responses.filter((r) => r.formId === args.formId),
  },
  Mutation: {
    createForm: (
      _: unknown,
      args: { title: string; description?: string | null; questions?: QuestionInput[] | null },
    ): Form => {
      const title = args.title.trim();
      if (!title) {
        throw new GraphQLError('Form title is required');
      }

      const form: Form = {
        id: randomUUID(),
        title,
        description: args.description?.trim() || null,
        questions: (args.questions ?? []).map(toQuestion),
      };

      store.forms.push(form);
      return form;
    },
    submitResponse: (
      _: unknown,
      args: { formId: string; answers?: AnswerInput[] | null },
    ): Response => {
      const form = store.forms.find((f) => f.id === args.formId);
      if (!form) {
        throw new GraphQLError('Form not found');
      }

      const answers = args.answers ?? [];
      checkAnswers(form, answers);

      const response: Response = {
        id: randomUUID(),
        formId: form.id,
        answers,
        createdAt: new Date().toISOString(),
      };

      store.responses.push(response);
      return response;
    },
  },
});
