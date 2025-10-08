import LoginPayload from "../Interfaces/LoginPayload";
import LoginResponse from "../Interfaces/LoginResponse";

class AuthRequests {
  private serverUrl = "http://localhost:3332";
  private routeLogin = "/login";

  /**
   * Envia os dados de login para o backend e retorna true se o login for bem-sucedido
   */
  async login(payload: LoginPayload): Promise<boolean> {
    try {
      // Mostra no console o que vai ser enviado
      console.log("Enviando login:", payload);

      const response = await fetch(`${this.serverUrl}${this.routeLogin}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // Status HTTP
      console.log("Status HTTP:", response.status);

      // Lê o corpo da resposta
      let data;
      try {
        data = await response.json();
      } catch (err) {
        console.error("Erro ao ler JSON:", err);
        throw new Error("Backend não retornou JSON válido");
      }

      console.log("Resposta do backend:", data);

      // Verifica sucesso (campo auth ou success)
      const sucesso = data.auth === true || data.success === true;

      if (sucesso) {
        const usuario = data.usuario || data.user || {};
        this.persistToken(
          data.token,
          usuario.nome || usuario.name || "Usuário",
          usuario.id_usuario || usuario.id || 0,
          true,
          usuario.avatarUrl || ""
        );
        return true;
      }

      // Se não for sucesso, lança erro com a mensagem do backend
      throw new Error(data.message || "Falha na autenticação");
    } catch (error) {
      console.error("Erro no login:", error);
      throw error;
    }
  }

  /**
   * Salva o token e informações do usuário no localStorage
   */
  persistToken(
    token: string,
    nomeUsuario: string,
    idUsuario: number,
    isAuth: boolean,
    avatarUrl: string
  ): void {
    localStorage.setItem("token", token);
    localStorage.setItem("nomeUsuario", nomeUsuario);
    localStorage.setItem("idUsuario", idUsuario.toString());
    localStorage.setItem("isAuth", isAuth.toString());
    localStorage.setItem("avatarUrl", avatarUrl);
  }

  /**
   * Remove token e dados do usuário e redireciona para login
   */
  removeToken(): void {
    localStorage.removeItem("token");
    localStorage.removeItem("nomeUsuario");
    localStorage.removeItem("idUsuario");
    localStorage.removeItem("isAuth");
    localStorage.removeItem("avatarUrl");
    window.location.href = "/login";
  }

  /**
   * Verifica se o token ainda é válido
   */
  checkTokenExpiry(): boolean {
    const token = localStorage.getItem("token");

    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const now = Math.floor(Date.now() / 1000);

      if (payload.exp < now) {
        this.removeToken();
        return false;
      }

      return true;
    } catch (error) {
      console.error("Erro ao verificar token:", error);
      return false;
    }
  }
}

export default new AuthRequests();
