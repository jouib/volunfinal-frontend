import { JSX } from "react";
import { Link, useNavigate } from "react-router-dom";
import estilo from "./Cabecalho.module.css";
import logotipo from "../../assets/logotipo.png";
import avatarDefault from "../../assets/icon.svg";
import { APP_ROUTES } from "../../appConfig";
import { useAuth } from "../../contexts/AuthContext";

function Cabecalho(): JSX.Element {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const avatar = user?.avatarUrl || avatarDefault;

  const handleAvatarClick = () => {
    if (user && user.email && user.idUsuario) {
      navigate(APP_ROUTES.ROUTE_PERFIL);
    } else {
      navigate(APP_ROUTES.ROUTE_LOGIN, { state: { from: APP_ROUTES.ROUTE_PERFIL } });
    }
  };

  const handleLogout = () => {
    logout();
    navigate(APP_ROUTES.ROUTE_HOME);
  };

  return (
    <header className={estilo.cabecalho}>
      <Link to={APP_ROUTES.ROUTE_HOME} className={estilo.imgLogo}>
        <img src={logotipo} alt="logotipo" />
      </Link>

      <nav className={estilo.links}>
        <Link to={APP_ROUTES.ROUTE_HOME}>Início</Link>
        <Link to={APP_ROUTES.ROUTE_TABELAS}>Tabelas</Link>
        <Link to={APP_ROUTES.ROUTE_LISTAGEM_MURAL}>Mural</Link>

        {!user ? (
          <div className={estilo.dropdown}>
            <button className={estilo.dropbtn}>Acesso</button>
            <div className={estilo.dropdownContent}>
              <Link to={APP_ROUTES.ROUTE_LOGIN}>LOGIN</Link>
              <Link to={APP_ROUTES.ROUTE_CADASTRO_ESCOLHA}>CADASTRO</Link>
            </div>
          </div>
        ) : (
          <button onClick={handleLogout} className={estilo.logoutBtn}>Sair</button>
        )}

        <button onClick={handleAvatarClick} className={estilo.avatarButton}>
          <img src={avatar} alt="Avatar" className={estilo.avatarCabecalho} />
        </button>
      </nav>
    </header>
  );
}

export default Cabecalho;
