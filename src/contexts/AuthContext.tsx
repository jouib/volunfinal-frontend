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
  loading: boolean;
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
  loading: true,
});

const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Carrega usuário do localStorage
  useEffect(() => {
    const loadUserFromStorage = () => {
      const email = localStorage.getItem('email');
      const idUsuario = localStorage.getItem('idUsuario');
      const avatarUrl = localStorage.getItem('avatarUrl');
      const nome = localStorage.getItem('nome');
      const telefone = localStorage.getItem('telefone');

      if (email && idUsuario) {
        setUser({ 
          email, 
          idUsuario, 
          avatarUrl, 
          nome, 
          telefone 
        });
      }
      setLoading(false);
    };

    loadUserFromStorage();
  }, []);

  const login = async (payload: LoginPayload): Promise<boolean> => {
    try {
      const resp: LoginResponse | null = await AuthRequests.login(payload);

      if (!resp) return false;

      // Extrai os dados da resposta de forma segura
      const email = resp.email || '';
      const idUsuario = resp.idUsuario || (resp as any)?.id_usuario || '';
      const avatarUrl = resp.avatarUrl || '';
      const nome = resp.nome || '';
      const telefone = resp.telefone || '';

      if (email && idUsuario) {
        const newUser = { 
          email, 
          idUsuario, 
          avatarUrl, 
          nome, 
          telefone 
        };
        
        // Atualiza estado
        setUser(newUser);
        
        // Salva no localStorage
        localStorage.setItem("email", email);
        localStorage.setItem("idUsuario", idUsuario);
        if (avatarUrl) localStorage.setItem("avatarUrl", avatarUrl);
        if (nome) localStorage.setItem("nome", nome);
        if (telefone) localStorage.setItem("telefone", telefone);
        
        // Salva o token se existir
        if (resp.token) {
          localStorage.setItem("token", resp.token);
        }

        return true;
      }
      return false;
    } catch (err) {
      console.error('Erro no login:', err);
      return false;
    }
  };

  const updateUser = async (userData: Partial<User>): Promise<void> => {
    try {
      // Atualiza localStorage
      if (userData.nome) localStorage.setItem('nome', userData.nome);
      if (userData.telefone) localStorage.setItem('telefone', userData.telefone);
      if (userData.avatarUrl) localStorage.setItem('avatarUrl', userData.avatarUrl);

      // Atualiza estado
      setUser(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          ...userData,
        };
      });
    } catch (err) {
      console.error('Erro ao atualizar usuário:', err);
      throw err;
    }
  };

  const logout = () => {
    // Limpa localStorage
    localStorage.removeItem('email');
    localStorage.removeItem('idUsuario');
    localStorage.removeItem('avatarUrl');
    localStorage.removeItem('nome');
    localStorage.removeItem('telefone');
    localStorage.removeItem('token');
    
    // Limpa estado
    setUser(null);
  };

  const isAuthenticated = !!user;
  const isAuth = isAuthenticated;
  const avatarUrl = user?.avatarUrl || '';
  const email = user?.email || '';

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
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};

export { AuthContext, AuthProvider, useAuth };