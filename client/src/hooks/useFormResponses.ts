import { useGetFormQuery, useGetResponsesQuery } from '../api/api';
import { toResponseView } from '../utils/mappers';

export const useFormResponses = (formId: string) => {
  const formQuery = useGetFormQuery(formId);
  const responsesQuery = useGetResponsesQuery(formId);

  const form = formQuery.data;
  const responses = form
    ? (responsesQuery.data ?? []).map((response, index) =>
        toResponseView(form.questions, response, index),
      )
    : [];

  return {
    form,
    responses,
    isLoading: formQuery.isLoading || responsesQuery.isLoading,
    error: formQuery.error ?? responsesQuery.error,
  };
};
