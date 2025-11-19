import { createContext, useContext, useState, useEffect } from 'react';
import AuthRequests from '../fetch/AuthRequests';
import LoginResponse from '../Interfaces/LoginResponse';

interface AuthContextType {
  user: LoginResponse | null;
  login: (email: string, senha: string) => Promise<boolean>;
  updateUser: (data: { nome?: string; telefone?: string; avatarUrl?: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<LoginResponse | null>(null);

  useEffect(() => {
    const storedUser = {
      token: localStorage.getItem('token') || '',
      email: localStorage.getItem('email') || '',
      idUsuario: Number(localStorage.getItem('idUsuario') || 0),
      nome: localStorage.getItem('nome') || '',
      avatarUrl: localStorage.getItem('avatarUrl') || '',
      telefone: localStorage.getItem('telefone') || '',
      auth: localStorage.getItem('isAuth') === 'true'
    };

    if (storedUser.auth) setUser(storedUser);
  }, []);

  const login = async (email: string, senha: string) => {
    const resp = await AuthRequests.login({ email, senha });
    if (!resp) return false;
    setUser(resp);
    return true;
  };

  const updateUser = async ({ nome, telefone, avatarUrl }: any) => {
    if (!user) return;

    const updated = {
      ...user,
      nome: nome ?? user.nome,
      telefone: telefone ?? user.telefone,
      avatarUrl: avatarUrl ?? user.avatarUrl
    };

    localStorage.setItem('nome', updated.nome);
    localStorage.setItem('telefone', updated.telefone);
    localStorage.setItem('avatarUrl', updated.avatarUrl);

    setUser(updated);
  };

  const logout = () => {
    AuthRequests.removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
