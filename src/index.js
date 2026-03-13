import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { DarkModeContextProvider } from './context/darkModeContext';
import { OrdersContextProvider } from './context/ordersContext';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <DarkModeContextProvider>
      <OrdersContextProvider>
        <App />
      </OrdersContextProvider>
    </DarkModeContextProvider>
  </React.StrictMode>
);


