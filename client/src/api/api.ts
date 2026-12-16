import { createApi } from '@reduxjs/toolkit/query/react';
import { graphqlBaseQuery } from './baseQuery';
import {
  CreateFormDocument,
  GetFormDocument,
  GetFormsDocument,
  GetResponsesDocument,
  SubmitResponseDocument,
  type CreateFormMutation,
  type CreateFormMutationVariables,
  type GetFormQuery,
  type GetFormsQuery,
  type GetResponsesQuery,
  type SubmitResponseMutation,
  type SubmitResponseMutationVariables,
} from './generated';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: graphqlBaseQuery('/graphql'),
  tagTypes: ['Form', 'Response'],
  endpoints: (build) => ({
    getForms: build.query<GetFormsQuery['forms'], void>({
      query: () => ({ document: GetFormsDocument }),
      transformResponse: (data: GetFormsQuery) => data.forms,
      providesTags: ['Form'],
    }),

    getForm: build.query<GetFormQuery['form'], string>({
      query: (id) => ({ document: GetFormDocument, variables: { id } }),
      transformResponse: (data: GetFormQuery) => data.form,
      providesTags: (_result, _error, id) => [{ type: 'Form', id }],
    }),

    getResponses: build.query<GetResponsesQuery['responses'], string>({
      query: (formId) => ({ document: GetResponsesDocument, variables: { formId } }),
      transformResponse: (data: GetResponsesQuery) => data.responses,
      providesTags: (_result, _error, formId) => [{ type: 'Response', id: formId }],
    }),

    createForm: build.mutation<CreateFormMutation['createForm'], CreateFormMutationVariables>({
      query: (variables) => ({ document: CreateFormDocument, variables }),
      transformResponse: (data: CreateFormMutation) => data.createForm,
      invalidatesTags: ['Form'],
    }),

    submitResponse: build.mutation<
      SubmitResponseMutation['submitResponse'],
      SubmitResponseMutationVariables
    >({
      query: (variables) => ({ document: SubmitResponseDocument, variables }),
      transformResponse: (data: SubmitResponseMutation) => data.submitResponse,
      invalidatesTags: (_result, _error, { formId }) => [{ type: 'Response', id: formId }],
    }),
  }),
});

export const {
  useGetFormsQuery,
  useGetFormQuery,
  useGetResponsesQuery,
  useCreateFormMutation,
  useSubmitResponseMutation,
} = api;
