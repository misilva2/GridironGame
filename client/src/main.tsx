import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { store } from './store';
import './index.css';

/**
 * Gridiron Legacy - Main Entry Point
 * 
 * "Every legend starts with a single decision."
 * 
 * This is where your journey begins. From this point forward,
 * every choice you make will shape your path to greatness.
 */

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
