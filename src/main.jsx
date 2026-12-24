import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './enhancements.css';
import './playfulness.css';
import './gift-corner.css';
import './pinata.css';
import './bubbly.css';
import './surprise-bubbles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
