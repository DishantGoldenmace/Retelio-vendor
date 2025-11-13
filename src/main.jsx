import ReactDOM from 'react-dom/client';
import { Suspense, StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Provider } from 'react-redux';
import { QueryClientProvider , QueryClient} from '@tanstack/react-query'

import App from './app';
import { Toaster } from 'react-hot-toast';
import { store } from './store/store';

// ----------------------------------------------------------------------

const root = ReactDOM.createRoot(document.getElementById('root'));
const queryClient = new QueryClient()

root.render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
         <Provider store={store}>
      <BrowserRouter>
        <Toaster position="top-right" />

        <Suspense>
          <App />
        </Suspense>
      </BrowserRouter>
      </Provider>
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>
);
