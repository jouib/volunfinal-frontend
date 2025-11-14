const API_SERVER_URL = import.meta.env.VITE_API_SERVER_URL;

/**
 * Configuração de todas as rotas da interface web
 * Todas as rotas são referenciadas em APP_ROUTES
 * e usadas pelo componente AppRoutes (routes.tsx)
**/
export const APP_ROUTES = {
  // Página inicial
  ROUTE_HOME: '/',

  // Login e acesso
  ROUTE_LOGIN: '/login',
  ROUTE_ACESSO: '/acesso',

  // Fluxo de cadastro
  ROUTE_CADASTRO_ESCOLHA: '/cadastro-escolha',
  ROUTE_CADASTRO_VOLUNTARIO: '/cadastro/voluntario',
  ROUTE_CADASTRO_TRABALHO: '/cadastro/trabalho',
  ROUTE_CADASTRO_PARTICIPACAO: '/cadastro/participacao',

  // Rotas de listagem
  ROUTE_LISTAGEM_VOLUNTARIOS: '/voluntarios',
  ROUTE_LISTAGEM_PARTICIPACAO: '/participacao',
  ROUTE_LISTAGEM_TRABALHO: '/trabalho',
  ROUTE_LISTAGEM_MURAL: '/mural',
  ROUTE_TABELAS: '/tabelas',

  // Outras páginas
  ROUTE_SOBRE_PROJETOS: '/sobre-projetos',
  ROUTE_PERFIL: '/perfil',
  ROUTE_LOGOUT: '/logout', // Adicionei a rota de logout

  // Rotas de atualização
  ROUTE_ATUALIZACAO_VOLUNTARIO: '/atualizar/voluntario',
  ROUTE_ATUALIZACAO_TRABALHO: '/atualizar/trabalho',
  ROUTE_ATUALIZACAO_PARTICIPACAO: '/atualizar/participacao',
}

// Configuração do servidor e endpoints da API
export const SERVER_CFG = {
  SERVER_URL: API_SERVER_URL ?? 'http://localhost:3332', // URL base da API

  API_ENDPOINTS: {
    LOGIN: '/login',
    CADASTRO_VOLUNTARIO: '/voluntario/novo',
    CADASTRO_TRABALHO: '/trabalho/novo',
    CADASTRO_PARTICIPACAO: '/participacao/novo',
  },
}