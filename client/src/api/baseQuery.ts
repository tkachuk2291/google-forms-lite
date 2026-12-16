import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import { print, type DocumentNode } from 'graphql';

export interface GraphqlRequest {
  document: DocumentNode;
  variables?: Record<string, unknown>;
}

export interface GraphqlError {
  message: string;
}

interface GraphqlResponse {
  data?: unknown;
  errors?: { message: string }[];
}

export const graphqlBaseQuery =
  (url: string): BaseQueryFn<GraphqlRequest, unknown, GraphqlError> =>
  async ({ document, variables }) => {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: print(document), variables }),
      });
      const body: GraphqlResponse = await response.json();

      if (body.errors?.length) {
        return { error: { message: body.errors.map((e) => e.message).join('; ') } };
      }

      return { data: body.data };
    } catch {
      return { error: { message: 'Could not reach the server. Is it running?' } };
    }
  };
