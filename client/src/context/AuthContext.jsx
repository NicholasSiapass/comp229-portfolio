import { createContext, useContext, useState } from 'react';
import { apiRequest } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const saved = sessionStorage.getItem('portfolio_auth');
    return saved ? JSON.parse(saved) : { token: null, user: null };
  });

  const signIn = async (credentials) => {
    const data = await apiRequest('/auth/signin', 'POST', credentials);
    sessionStorage.setItem('portfolio_auth', JSON.stringify(data));
    setAuth(data);
    return data;
  };

  const signOut = async () => {
    await apiRequest('/auth/signout', 'GET');
    sessionStorage.removeItem('portfolio_auth');
    setAuth({ token: null, user: null });
  };

  return (
    <AuthContext.Provider value={{
      token: auth.token,
      user: auth.user,
      isAuthenticated: Boolean(auth.token),
      isAdmin: auth.user?.role === 'admin',
      signIn,
      signOut
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
