import React from 'react';
import ReactDOM from 'react-dom/client';
import { ToastContainer } from 'react-toastify';
import App from './App.jsx';
import { TodoProvider } from './context/TodoContext.jsx';
import './index.css';
import 'react-toastify/dist/ReactToastify.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TodoProvider>
      <App />
      <ToastContainer position="top-right" autoClose={2500} hideProgressBar={false} />
    </TodoProvider>
  </React.StrictMode>
);
