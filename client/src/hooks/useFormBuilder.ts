import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateFormMutation } from '../api/api';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  builderReset,
  descriptionChanged,
  questionAdded,
  titleChanged,
} from '../features/builder/builderSlice';
import type { QuestionType } from '../types/form';
import { toCreateFormVariables } from '../utils/mappers';
import { hasErrors, validateDraft } from '../utils/validation';

export const useFormBuilder = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const draft = useAppSelector((state) => state.builder);
  const [createForm, { isLoading: isSaving, error: saveError }] = useCreateFormMutation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const errors = isSubmitted ? validateDraft(draft) : {};

  const changeTitle = (value: string) => dispatch(titleChanged(value));
  const changeDescription = (value: string) => dispatch(descriptionChanged(value));
  const addQuestion = (type: QuestionType) => dispatch(questionAdded(type));

  const cancel = () => {
    dispatch(builderReset());
    navigate('/');
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();

    setIsSubmitted(true);
    if (hasErrors(validateDraft(draft))) {
      return;
    }

    try {
      await createForm(toCreateFormVariables(draft)).unwrap();
      dispatch(builderReset());
      navigate('/');
    } catch {
      return;
    }
  };

  return {
    draft,
    errors,
    isSaving,
    saveError,
    changeTitle,
    changeDescription,
    addQuestion,
    cancel,
    save,
  };
};
