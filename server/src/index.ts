import { createServer } from 'node:http';
import { createApp } from './app';

const PORT = Number(process.env.PORT) || 4000;

createServer(createApp()).listen(PORT, () => {
  console.log(`GraphQL server is running on http://localhost:${PORT}/graphql`);
});
