import { useState } from 'react';
import type { ReactNode } from 'react';

import { AuthContext } from './authContext';
import type { User } from '../types/auth';

const STORAGE_KEY = 'repairtrack_session';

const DEMO_USER: User = {
  id: 1,
  name: 'Administrador',
  email: 'admin@repairtrack.com',
  role: 'admin',
};

function getStoredUser(): User | null {
  try {
    const storedUser = localStorage.getItem(STORAGE_KEY);

    if (!storedUser) {
      return null;
    }

    const parsed = JSON.parse(storedUser);

    return parsed?.email === DEMO_USER.email
      ? DEMO_USER
      : null;
  } catch {
    return null;
  }
}

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getStoredUser);

  function login(email: string, password: string): boolean {
    const validEmail =
      email.trim().toLowerCase() === DEMO_USER.email;

    const validPassword = password === 'admin123';

    if (!validEmail || !validPassword) {
      return false;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_USER));
    } catch {
      // The simulated sign-in still works during this visit.
    }

    setUser(DEMO_USER);

    return true;
  }

  function logout() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Sign out of the current session even if storage is unavailable.
    }
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;