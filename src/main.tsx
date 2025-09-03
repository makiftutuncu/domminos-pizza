import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {App} from './App.tsx';
import './main.css'
import {cacheExchange, Client, fetchExchange, Provider} from "urql";

const client = new Client({
  url: 'http://localhost:3000/graphql',
  exchanges: [cacheExchange, fetchExchange],
  suspense: true,
  fetchOptions: {
    headers: {
      "Content-Type": "application/json"
    }
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider value={client}>
      <App/>
    </Provider>
  </StrictMode>,
);
