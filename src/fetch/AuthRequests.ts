import { SERVER_CFG, APP_ROUTES } from '../appConfig';
import LoginPayload from "../Interfaces/LoginPayload";
import LoginResponse from "../Interfaces/LoginResponse";

class AuthRequests {
    private serverUrl: string;
    private routeLogin: string;
  updateUser: any;
    
    constructor() {
        this.serverUrl = SERVER_CFG.SERVER_URL;
        this.routeLogin = SERVER_CFG.API_ENDPOINTS.LOGIN;
    }

    async login(payload: LoginPayload): Promise<LoginResponse | null> {       
        try {
            const response = await fetch(`${this.serverUrl}${this.routeLogin}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            if (!response.ok) {
                throw new Error('Falha no login');
            }

            const data = await response.json();

            if (data.token || data.auth === true) {
                const usuario = data.usuario || data.user || {};

                const email = usuario.email ?? data.email ?? payload.email ?? "";
                
                const rawId = usuario.id_usuario ?? usuario.id ?? data.idUsuario ?? 0;
                const idUsuario = Number(rawId);

                const nome = String(usuario.nome ?? data.nome ?? "Usuário");
                const avatarUrl = String(usuario.avatarUrl ?? data.avatarUrl ?? "");
                const telefone = String(usuario.telefone ?? data.telefone ?? "");

                const loginResp: LoginResponse = {
                    token: String(data.token ?? ""),
                    usuario: {
                        id_usuario: idUsuario,
                        nome,
                        avatarUrl,
                    } as any,
                    email,
                    idUsuario,
                    nome,
                    avatarUrl,
                    telefone,
                    auth: true,
                };

                this.persistData(loginResp);
                return loginResp;
            }

            throw new Error(data?.message || 'Falha na autenticação');
        } catch {
            return null;
        }
    }

    persistData(data: LoginResponse) {
        localStorage.setItem('token', String(data.token ?? ""));
        localStorage.setItem('email', String(data.email ?? ""));
        localStorage.setItem('idUsuario', String(data.idUsuario ?? ""));
        localStorage.setItem('nome', String(data.nome ?? ""));
        localStorage.setItem('avatarUrl', String(data.avatarUrl ?? ""));
        localStorage.setItem('telefone', String(data.telefone ?? ""));
        localStorage.setItem('isAuth', "true");
    }

    removeToken() {
        localStorage.clear();
        window.location.href = `${APP_ROUTES.ROUTE_LOGIN}`;
    }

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
            } catch {
                return false;
            }
        }
        return false;
    }
}

export default new AuthRequests();
