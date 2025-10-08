import LoginPayload from "../Interfaces/LoginPayload";
import LoginResponse from "../Interfaces/LoginResponse";

class AuthRequests {
  private serverUrl = 'http://localhost:3332';
  private routeLogin = '/login';

  /**
   * Envia os dados de login para o backend e retorna true se autenticação for bem-sucedida
   */
  async login(payload: LoginPayload): Promise<boolean> {
    try {
      const response = await fetch(`${this.serverUrl}${this.routeLogin}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      // Se a resposta NÃO for 200/OK, o servidor enviou um erro
      if (!response.ok) {
        // Tenta ler o corpo da resposta para pegar a mensagem de erro que o backend enviou
        const errorData: LoginResponse = await response.json();
        
        // Lança um erro com a mensagem do backend, ou uma mensagem genérica
        throw new Error(errorData.message || 'Falha na autenticação. Credenciais inválidas.');
      }

      const data: LoginResponse = await response.json();

      // Verifica se a propriedade 'auth' está presente e é true
      if (data.auth) {
        // Se 'data.usuario' existir, passa os dados para persistToken
        if (data.usuario) {
            this.persistToken(data.token as string, data.usuario.nome, data.usuario.id_usuario, data.auth, data.usuario.avatarUrl || '' );
        }
        return true;
      }

      // Se 'auth' for false, lança um erro com a mensagem do backend
      throw new Error(data.message || 'Falha na autenticação.');

    } catch (error) {
      // O 'catch' pega erros de rede ou o erro que lançamos acima
      console.error('Erro no login:', error);
      // É importante relançar o erro para que o 'try/catch' do LoginForm o capture e exiba a mensagem
      throw error;
    }
  }

  /**
   * Persiste token e dados do usuário no localStorage
   */
  persistToken(token: string, nomeUsuario: string, idUsuario: number, isAuth: boolean, avatarUrl: string): void {
    localStorage.setItem('token', token);
    // Renomeado de 'email' para 'nomeUsuario' para consistência com LoginResponse.usuario.nome
    localStorage.setItem('nomeUsuario', nomeUsuario); 
    localStorage.setItem('idUsuario', idUsuario.toString());
    localStorage.setItem('isAuth', isAuth.toString());
    localStorage.setItem('avatarUrl', avatarUrl);
  }

  /**
   * Remove token e dados do usuário do localStorage e redireciona para login
   */
  removeToken(): void {
    localStorage.removeItem('token');
    // Corrigido: 'email+S' para 'nomeUsuario' ou o que for o nome correto da chave
    localStorage.removeItem('nomeUsuario'); 
    localStorage.removeItem('idUsuario');
    localStorage.removeItem('isAuth');
    localStorage.removeItem('avatarUrl');
    window.location.href = '/login';
  }

  /**
   * Verifica se o token JWT armazenado está válido
   */
  checkTokenExpiry(): boolean {
    const token = localStorage.getItem('token');

    if (!token) return false;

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
}

export default new AuthRequests();