import { readFileSync } from 'node:fs';
import { createSchema, createYoga } from 'graphql-yoga';
import { createResolvers } from './resolvers';
import { createStore } from './store';

const typeDefs = readFileSync(new URL('./schema.graphql', import.meta.url), 'utf-8');

export const createApp = () =>
  createYoga({
    schema: createSchema({
      typeDefs,
      resolvers: createResolvers(createStore()),
    }),
  });
