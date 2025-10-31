/**
 * AppRoutes.tsx
 * Componente que gerencia todas as rotas da aplicação
 */
import { JSX } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { APP_ROUTES } from './appConfig';

// Páginas principais
import PHome from './pages/PHome/PHome';
import PLogin from './pages/PLogin/PLogin';
import PListaVoluntarios from './pages/PListagem/PListaVoluntarios/PListaVoluntario';
import PListagemTrabalhos from './pages/PListagem/PlistaTrabalhos/PListaTrabalho';
import PListaParticipacao from './pages/PListagem/PListParticipacao/PListaParticipacao';
import PListagemMural from './pages/PListagem/PListaMural/PListaMural';
import PSobreProjetos from './pages/PSobreProjetos/PSobreProjetos';
import UserPerfil from './components/UserPerfil/UserPerfil';


//páginas de atualização
import PAtualizacaoVoluntario from './pages/PAtualizacao/PAtualizacaoVoluntario/PAtualizacaoVoluntario';
import PAtualizacaoTrabalho from './pages/PAtualizacao/PAtualizacaoTrabalho/PAtualizacaoTrabalho';
import PAtualizacaoParticipacao from './pages/PAtualizacao/PAtualizacaoParticao/PAtualizacaoParticipacao';

// Componentes auxiliares
import Acesso from './components/Acesso/Acesso';
import CadastroEscolha from './components/CadastroEscolha/CadastroEscolha';
import CadastroVoluntario from './components/LoginForm/Cadastro/Voluntario/CadastroVoluntario';
import CadastroParticipacao from './components/LoginForm/Cadastro/Participacao/CadastroParticipacao';
import CadastroTrabalho from './components/LoginForm/Cadastro/Trabalho/CadastroTrabalho';
import TabelasAbas from './components/Tabelas/TabelaAba';
import PrivateRoute from './components/PrivateRoute/PrivateLogin';

/**
 * Componente que contém todas as rotas da aplicação
 */
function AppRoutes(): JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas públicas */}
        <Route path={APP_ROUTES.ROUTE_HOME} element={<PHome />} />
        <Route path={APP_ROUTES.ROUTE_ACESSO} element={<Acesso />} />
        <Route path={APP_ROUTES.ROUTE_LOGIN} element={<PLogin />} />

        {/* Fluxo de cadastro */}
        <Route path={APP_ROUTES.ROUTE_CADASTRO_ESCOLHA} element={<CadastroEscolha />} />
        <Route path={APP_ROUTES.ROUTE_CADASTRO_VOLUNTARIO} element={<CadastroVoluntario />} />
        <Route path={APP_ROUTES.ROUTE_CADASTRO_TRABALHO} element={<CadastroTrabalho />} />
        <Route path={APP_ROUTES.ROUTE_CADASTRO_PARTICIPACAO} element={<CadastroParticipacao />} />

        {/* Rotas protegidas */}
        <Route 
          path={APP_ROUTES.ROUTE_LISTAGEM_VOLUNTARIOS} 
          element={<PrivateRoute><PListaVoluntarios /></PrivateRoute>} 
        />
        <Route 
          path={APP_ROUTES.ROUTE_LISTAGEM_PARTICIPACAO} 
          element={<PrivateRoute><PListaParticipacao /></PrivateRoute>} 
        />
        <Route 
          path={APP_ROUTES.ROUTE_LISTAGEM_TRABALHO} 
          element={<PrivateRoute><PListagemTrabalhos /></PrivateRoute>} 
        />
        <Route 
          path={APP_ROUTES.ROUTE_LISTAGEM_MURAL} 
          element={<PrivateRoute><PListagemMural /></PrivateRoute>} 
        />
        <Route 
          path={APP_ROUTES.ROUTE_TABELAS} 
          element={<PrivateRoute><TabelasAbas /></PrivateRoute>} 
        />

        {/* Outras rotas */}
        <Route path={APP_ROUTES.ROUTE_SOBRE_PROJETOS} element={<PSobreProjetos />} />
        <Route path="/perfil" element={<PrivateRoute><UserPerfil /></PrivateRoute>} />
        <Route path={APP_ROUTES.ROUTE_PERFIL} element={<UserPerfil />} />

        {/* Rotas de Atualização */}
         <Route path={`${APP_ROUTES.ROUTE_ATUALIZACAO_VOLUNTARIO}/:idVoluntario`} element={<PAtualizacaoVoluntario />}/>
         <Route path={`${APP_ROUTES.ROUTE_ATUALIZACAO_TRABALHO}/:idTrabalho`} element={<PAtualizacaoTrabalho />}/>
         <Route path={`${APP_ROUTES.ROUTE_ATUALIZACAO_PARTICIPACAO}/:idParticipacao`} element={<PAtualizacaoParticipacao />}/>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
