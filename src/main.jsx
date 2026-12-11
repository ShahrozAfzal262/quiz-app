import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { loadSavedData } from './storage';
import './index.css';

// Load saved progress from quiz-data.json first, then show the app.
loadSavedData().finally(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
