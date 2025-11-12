import { SERVER_CFG, APP_ROUTES } from '../appConfig';
import LoginPayload from "../Interfaces/LoginPayload";
import LoginResponse from "../Interfaces/LoginResponse";

/**
 * Classe para lidar com autenticação
 */
class AuthRequests {

    private serverUrl: string;
    private routeLogin: string;
    
    /**
     * Construtor das rotas e do endereço do servidor
     */
    constructor() {
        this.serverUrl = SERVER_CFG.SERVER_URL;
        this.routeLogin = SERVER_CFG.API_ENDPOINTS.LOGIN;
    }

    /**
     * Realiza a autenticação no servidor
     * @param {*} payload - email e senha do usuário
     * @returns **LoginResponse** caso sucesso, **null** caso erro
     */
    async login(payload: LoginPayload): Promise<LoginResponse | null> {       
        try {
            console.log("Enviando login:", payload);

            // Faz a requisição POST ao servidor
            const response = await fetch(`${this.serverUrl}${this.routeLogin}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            // Verifica falha na comunicação
            if (!response.ok) {
                console.log('Erro na autenticação');
                throw new Error('Falha no login');
            }

            // Caso sucesso, lê o JSON de resposta
            const data = await response.json();
            console.log("Resposta do backend:", data);

            // Verifica se o backend retornou sucesso
            if (data.token || data.auth === true || data.success === true) {
                const usuario = data.usuario || data.user || {};
                const email = usuario.email ?? data.email ?? "";
                const idUsuario = usuario.id_usuario ?? usuario.id ?? data.idUsuario ?? "";
                const nome = usuario.nome ?? usuario.name ?? data.nome ?? "Usuário";
                const avatarUrl = usuario.avatarUrl ?? data.avatarUrl ?? "";
                const telefone = usuario.telefone ?? data.telefone ?? "";

                const loginResp: LoginResponse = {
                    token: data.token ?? "",
                    usuario: {
                        id_usuario: idUsuario,
                        nome,
                        avatarUrl,
                    },
                    email,
                    idUsuario,
                    nome,
                    avatarUrl,
                    telefone,
                    auth: true,
                };

                // Persiste os dados no localStorage
                this.persistToken(
                    String(loginResp.token ?? ""),
                    String(nome),
                    String(idUsuario),
                    true,
                    String(avatarUrl)
                );

                localStorage.setItem('isLoggedIn', 'true');

                // Retorna os dados do login
                return loginResp;
            }

            throw new Error(data?.message || 'Falha na autenticação');
        } catch (error) {
            console.error('Erro no login:', error);
            throw error;
        }
    }

    /**
     * Persiste o token e dados do usuário no localStorage
     */
    persistToken(token: string, nomeUsuario: string, idUsuario: string, isAuth: boolean, avatarUrl: string) {
        localStorage.setItem('token', token);
        localStorage.setItem('nomeUsuario', nomeUsuario);
        localStorage.setItem('idUsuario', idUsuario);
        localStorage.setItem('isAuth', isAuth.toString());
        localStorage.setItem('avatarUrl', avatarUrl);
    }

    /**
     * Remove informações do localStorage e redireciona para login
     */
    removeToken() {
        localStorage.removeItem('token');
        localStorage.removeItem('nomeUsuario');
        localStorage.removeItem('idUsuario');
        localStorage.removeItem('isAuth');
        localStorage.removeItem('avatarUrl');
        localStorage.removeItem('isLoggedIn');
        window.location.href = `${APP_ROUTES.ROUTE_LOGIN}`;
    }

    /**
     * Verifica a validade do token
     * @returns **true** caso token válido, **false** caso expirado ou ausente
     */
    checkTokenExpiry() {
        const token = localStorage.getItem('token');
        
        if (token) {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                const now = Math.floor(Date.now() / 1000);

                if (payload.exp < now) {
                    this.removeToken();
                    return false;
                }
                return true;
            } catch (error) {
                console.error('Erro ao verificar token:', error);
                return false;
            }
        }
        return false;
    }
}

export default new AuthRequests();

