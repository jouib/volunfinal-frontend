import { JSX } from 'react';
import { Link } from 'react-router-dom'; // pra navegação sem reload
import estilo from './Cabecalho.module.css';
import logotipo from '../../assets/logotipo.png';
import avatarDefault from '../../assets/icon.svg';
import { APP_ROUTES } from '../../appConfig';
import { useAuth } from '../../contexts/AuthContext';

function Cabecalho(): JSX.Element {
  // Pega o usuário do contexto de autenticação
  const { user } = useAuth();

  // Se existe usuário logado
  const isLoggedIn = !!user;

  // Avatar do usuário ou padrão
  const avatar = user?.avatarUrl || avatarDefault;

  return (
    <header className={estilo.cabecalho}>
      {/* Logo no canto esquerdo, link pra home */}
      <Link to={APP_ROUTES.ROUTE_HOME} className={estilo.imgLogo}>
        <img src={logotipo} alt="logotipo" />
      </Link>

      {/* Navegação principal */}
      <nav className={estilo.links}>
        {/* Links sempre visíveis */}
        <Link to={APP_ROUTES.ROUTE_HOME}>Início</Link>
        <Link to={APP_ROUTES.ROUTE_LISTAGEM_MURAL}>Mural</Link>

        {/* Só aparece se estiver logado */}
        {isLoggedIn && <Link to={APP_ROUTES.ROUTE_TABELAS}>Tabelas</Link>}

        {/* Avatar clicável leva direto pra editar perfil */}
        {isLoggedIn ? (
          <Link to={APP_ROUTES.ROUTE_EDITAR_PERFIL} className={estilo.avatarLink}>
            <img src={avatar} alt="Avatar" className={estilo.avatarCabecalho} />
          </Link>
        ) : (
          // Antes do login, mostra link de Login
          <Link to={APP_ROUTES.ROUTE_LOGIN}>Login</Link>
        )}

        {/* Dropdown de acesso (login e cadastro), só aparece se NÃO estiver logado */}
        {!isLoggedIn && (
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
