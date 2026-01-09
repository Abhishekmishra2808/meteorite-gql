import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';

// Use proxy in production (Vercel), direct endpoint in development
const graphqlEndpoint = import.meta.env.PROD
  ? '/api/graphql' // Vercel serverless proxy
  : 'http://13.200.172.225:1337/graphql'; // Direct in dev

const httpLink = createHttpLink({
  uri: graphqlEndpoint,
});

export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});
