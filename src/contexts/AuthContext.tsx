import React, { createContext, useState, ReactNode, useEffect, useContext } from 'react';
import LoginPayload from '../Interfaces/LoginPayload';
import AuthRequests from '../fetch/AuthRequests';
import LoginResponse from '../Interfaces/LoginResponse';

interface User {
  email: string | null;
  idUsuario: string | null;
  avatarUrl?: string | null;
  nome?: string | null;
  telefone?: string | null;
}

interface AuthContextType {
  isAuth: boolean;
  avatarUrl: string;
  email: string;
  user: User | null;
  login: (payload: LoginPayload) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  updateUser: (userData: Partial<User>) => Promise<void>;
  loading: boolean; // <<< adicionado
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => false,
  logout: () => {},
  isAuthenticated: false,
  isAuth: false,
  avatarUrl: '',
  email: '',
  updateUser: async () => {},
  loading: true, // <<< adicionado
});

const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // <<< novo estado

  // Carrega usuário do localStorage
  useEffect(() => {
    const email = localStorage.getItem('email');
    const idUsuario = localStorage.getItem('idUsuario');
    const avatarUrl = localStorage.getItem('avatarUrl');
    const nome = localStorage.getItem('nome');
    const telefone = localStorage.getItem('telefone');

    if (email && idUsuario) {
      setUser({ email, idUsuario, avatarUrl, nome, telefone });
    }
    setLoading(false); // terminou de carregar
  }, []);

  const login = async (payload: LoginPayload): Promise<boolean> => {
  try {
    const resp: LoginResponse | null = await AuthRequests.login(payload);

    if (!resp) return false;

    const email = resp.email ?? (resp.usuario as any)?.email ?? '';
    const idUsuario = resp.idUsuario ?? (resp.usuario as any)?.id_usuario ?? '';
    const avatarUrl = resp.avatarUrl ?? (resp.usuario as any)?.avatarUrl ?? '';
    const nome = resp.nome ?? (resp.usuario as any)?.nome ?? '';
    const telefone = resp.telefone ?? (resp.usuario as any)?.telefone ?? '';

    if (email && idUsuario) {
      const newUser = { email, idUsuario, avatarUrl, nome, telefone };
      setUser(newUser);
      localStorage.setItem("email", email);
      localStorage.setItem("idUsuario", idUsuario);
      if (avatarUrl) localStorage.setItem("avatarUrl", avatarUrl);
      if (nome) localStorage.setItem("nome", nome);
      if (telefone) localStorage.setItem("telefone", telefone);
      
      // Salva o token também se existir
      if (resp.token) {
        localStorage.setItem("token", resp.token);
      }

      return true;
    }
    return false;
  } catch (err) {
    console.error(err);
    return false;
  }
};

  const updateUser = async (userData: Partial<User>): Promise<void> => {
    try {
      if (userData.nome) localStorage.setItem('nome', userData.nome);
      if (userData.telefone) localStorage.setItem('telefone', userData.telefone);

      setUser(prev => ({
        ...prev!,
        ...userData,
      }));
    } catch (err) {
      console.error('Erro ao atualizar usuário:', err);
      throw err;
    }
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  const isAuthenticated = !!user;
  const isAuth = isAuthenticated;
  const avatarUrl = user?.avatarUrl ?? '';
  const email = user?.email ?? '';

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUser,
        isAuthenticated,
        isAuth,
        avatarUrl,
        email,
        loading, // <<< exposto
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

export { AuthContext, AuthProvider, useAuth };
