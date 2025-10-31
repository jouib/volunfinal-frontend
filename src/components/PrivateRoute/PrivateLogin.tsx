// Componente que protege rotas que só podem ser acessadas se o usuário estiver logado
import { JSX } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface PrivateLoginProps {
  children: JSX.Element;
}

export default function PrivateLogin({ children }: PrivateLoginProps): JSX.Element {
  const { user } = useAuth();

  // Se não tiver usuário logado, redireciona pro login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Se estiver logado, renderiza a página normalmente
  return children;
}
