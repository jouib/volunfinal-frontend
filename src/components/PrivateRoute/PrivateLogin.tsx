import { useAuth } from "../../contexts/AuthContext";
import { Navigate, useLocation } from "react-router-dom";
import { APP_ROUTES } from "../../appConfig";
import { JSX } from "react";

interface PrivateRouteProps {
  children: JSX.Element;
}

function PrivateRoute({ children }: PrivateRouteProps): JSX.Element {
  const { user } = useAuth();
  const location = useLocation();

  console.log("🛡️ PrivateRoute:", { user, path: location.pathname });

  // Se não está autenticado, redireciona para login
  if (!user) {
    console.log("❌ Não autenticado, redirecionando para login");
    return <Navigate to={APP_ROUTES.ROUTE_LOGIN} state={{ from: location }} replace />;
  }

  // Se está autenticado, mostra o conteúdo
  console.log("✅ Usuário autenticado, mostrando conteúdo protegido");
  return children;
}

export default PrivateRoute;