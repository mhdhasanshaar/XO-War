
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

console.log("Attempting to mount application...");

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error("FATAL: Could not find #root element");
  throw new Error("Could not find root element to mount to");
}

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log("Application mounted successfully.");
} catch (e) {
  console.error("Failed to mount React application:", e);
  document.body.innerHTML = '<div style="color:white; padding:20px; font-family:sans-serif;"><h1>Failed to load application</h1><p>Check the console for error details.</p></div>';
}
