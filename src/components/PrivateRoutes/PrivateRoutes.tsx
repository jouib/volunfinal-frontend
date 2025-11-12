// components/PrivateRoute/PrivateRoute.tsx
import { JSX } from "react";
import { Navigate, useLocation } from "react-router-dom";

interface PrivateRouteProps {
  children: JSX.Element;
}

const PrivateRoute = ({ children }: PrivateRouteProps): JSX.Element => {
  const location = useLocation();
  const token = localStorage.getItem("token");

  if (!token) {
    // Usuário não está logado → redireciona pro login
    return <Navigate to="/login" state={{ from: location.pathname + location.search }} replace />;
  }

  // Usuário logado → renderiza o componente
  return children;
};

export default PrivateRoute;
