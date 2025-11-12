import { JSX } from "react";
import { Link } from "react-router-dom";
import estilo from "./Cabecalho.module.css";
import logotipo from "../../assets/logotipo.png";
import avatarDefault from "../../assets/icon.svg";
import { APP_ROUTES } from "../../appConfig";
import { useAuth } from "../../contexts/AuthContext";
import { FaEdit } from "react-icons/fa";

function Cabecalho(): JSX.Element {
  const { user } = useAuth();
  const isLoggedIn = !!user;
  const avatar = user?.avatarUrl || avatarDefault;

  return (
    <header className={estilo.cabecalho}>
      {/* Logo */}
      <Link to={APP_ROUTES.ROUTE_HOME} className={estilo.imgLogo}>
        <img src={logotipo} alt="logotipo" />
      </Link>

      {/* Navegação */}
      <nav className={estilo.links}>
        <Link to={APP_ROUTES.ROUTE_HOME}>Início</Link>
        <Link to={APP_ROUTES.ROUTE_TABELAS}>Tabelas</Link>
        <Link to={APP_ROUTES.ROUTE_LISTAGEM_MURAL}>Mural</Link>

        {isLoggedIn ? (
          <div className={estilo.userArea}>
            <Link to={APP_ROUTES.ROUTE_PERFIL} className={estilo.avatarLink}>
              <img
                src={avatar}
                alt="Avatar"
                className={estilo.avatarCabecalho}
              />
            </Link>
            <Link
              to={APP_ROUTES.ROUTE_EDITAR_PERFIL} // rota pra edição do perfil
              className={estilo.editIconLink}
            >
              <FaEdit className={estilo.editIcon} />
            </Link>
          </div>
        ) : (
          <div className={estilo.dropdown}>
            <button className={estilo.dropbtn}>Acesso</button>
            <div className={estilo.dropdownContent}>
              <Link to={APP_ROUTES.ROUTE_LOGIN}>LOGIN</Link>
              <Link to={APP_ROUTES.ROUTE_CADASTRO_ESCOLHA}>CADASTRO</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Cabecalho;
