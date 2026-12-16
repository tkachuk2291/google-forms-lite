import { useEffect, useState, type FormEvent } from 'react';
import { useGetFormQuery, useSubmitResponseMutation } from '../api/api';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { answerChanged, fillerReset, optionToggled } from '../features/filler/fillerSlice';
import { toAnswerInputs } from '../utils/mappers';
import { hasErrors, validateAnswers } from '../utils/validation';

export const useFormFiller = (formId: string) => {
  const dispatch = useAppDispatch();
  const answers = useAppSelector((state) => state.filler.answers);
  const { data: form, isLoading, error } = useGetFormQuery(formId);
  const [submitResponse, submitState] = useSubmitResponseMutation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const errors = isSubmitted && form ? validateAnswers(form.questions, answers) : {};

  useEffect(() => {
    dispatch(fillerReset());
    setIsSubmitted(false);
  }, [dispatch, formId]);

  const changeAnswer = (questionId: string, value: string) =>
    dispatch(answerChanged({ questionId, value }));

  const toggleOption = (questionId: string, option: string) =>
    dispatch(optionToggled({ questionId, option }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form) {
      return;
    }

    setIsSubmitted(true);
    if (hasErrors(validateAnswers(form.questions, answers))) {
      return;
    }

    try {
      await submitResponse({ formId, answers: toAnswerInputs(form.questions, answers) }).unwrap();
      dispatch(fillerReset());
      setIsSubmitted(false);
    } catch {
      return;
    }
  };

  const fillAgain = () => submitState.reset();

  return {
    form,
    answers,
    errors,
    isLoading,
    loadError: error,
    isSubmitting: submitState.isLoading,
    isSubmitted: submitState.isSuccess,
    submitError: submitState.error,
    changeAnswer,
    toggleOption,
    submit,
    fillAgain,
  };
};
