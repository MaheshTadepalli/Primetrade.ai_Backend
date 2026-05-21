import { createContext, useContext, useMemo, useState } from 'react';
import { loginUser, registerUser } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem('task-auth');
    return stored ? JSON.parse(stored) : null;
  });

  const saveAuth = (payload) => {
    setAuth(payload);
    localStorage.setItem('task-auth', JSON.stringify(payload));
  };

  const register = async (form) => {
    const { data } = await registerUser(form);
    saveAuth(data.data);
    return data.message;
  };

  const login = async (form) => {
    const { data } = await loginUser(form);
    saveAuth(data.data);
    return data.message;
  };

  const logout = () => {
    setAuth(null);
    localStorage.removeItem('task-auth');
  };

  const value = useMemo(
    () => ({
      auth,
      user: auth?.user || null,
      token: auth?.token || null,
      isAuthenticated: Boolean(auth?.token),
      register,
      login,
      logout
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
