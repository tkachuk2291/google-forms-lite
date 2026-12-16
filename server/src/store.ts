import type { Form, Response } from './types';

export interface Store {
  forms: Form[];
  responses: Response[];
}

export const createStore = (): Store => ({
  forms: [],
  responses: [],
});
