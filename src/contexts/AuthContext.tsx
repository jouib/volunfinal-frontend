import { createContext, useContext, useState, useEffect } from "react";
import AuthRequests from "../fetch/AuthRequests";

interface UserData {
  id_usuario: number;
  nome: string;
  email: string;
  telefone: string;
  avatarUrl: string;
}

interface AuthContextType {
  user: UserData | null;
  login: (email: string, senha: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<UserData>) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const idUsuario = Number(localStorage.getItem("idUsuario") || 0);
    const nome = localStorage.getItem("nome") || "";
    const email = localStorage.getItem("email") || "";
    const telefone = localStorage.getItem("telefone") || "";
    const avatarUrl = localStorage.getItem("avatarUrl") || "";

    if (nome || email) {
      setUser({
        id_usuario: idUsuario,
        nome,
        email,
        telefone,
        avatarUrl,
      });
    }
  }, []);

  const login = async (email: string, senha: string) => {
    const resp = await AuthRequests.login({ email, senha });
    if (!resp) return false;

    const newUser: UserData = {
      id_usuario: resp.idUsuario ?? 0,
      nome: resp.nome ?? "",
      email: resp.email ?? "",
      telefone: resp.telefone ?? "",
      avatarUrl: resp.avatarUrl ?? "",
    };

    setUser(newUser);

    localStorage.setItem("idUsuario", String(newUser.id_usuario));
    localStorage.setItem("nome", newUser.nome);
    localStorage.setItem("email", newUser.email);
    localStorage.setItem("telefone", newUser.telefone);
    localStorage.setItem("avatarUrl", newUser.avatarUrl);

    return true;
  };

  const updateUser = async (data: Partial<UserData>) => {
    if (!user) return false;

    try {
      const updatedUser: UserData = {
        ...user,
        ...data,
      };

      setUser(updatedUser);

      localStorage.setItem("idUsuario", String(updatedUser.id_usuario));
      localStorage.setItem("nome", updatedUser.nome);
      localStorage.setItem("email", updatedUser.email);
      localStorage.setItem("telefone", updatedUser.telefone);
      localStorage.setItem("avatarUrl", updatedUser.avatarUrl);

      return true;
    } catch (err) {
      console.error("Erro ao atualizar:", err);
      return false;
    }
  };

  const logout = () => {
    localStorage.clear();
    AuthRequests.removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
