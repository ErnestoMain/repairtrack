import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import RepairStorageNotice from './components/RepairStorageNotice';

import AuthProvider from './context/AuthProvider';
import RepairProvider from './context/RepairProvider';

import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RepairProvider>
          <RepairStorageNotice />
          <App />
        </RepairProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);