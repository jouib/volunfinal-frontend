import { JSX } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface PrivateLoginProps {
  children: JSX.Element;
}

export default function PrivateLogin({ children }: PrivateLoginProps): JSX.Element {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Carregando...</div>; // espera o contexto carregar
  if (!user) return <Navigate to="/login" replace />; // redireciona se não estiver logado

  return children;
}
