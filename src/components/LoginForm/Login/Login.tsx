// pages/PLogin/LoginForm.tsx
import { JSX, useState, FormEvent } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import estilo from "./LoginForm.module.css";
import AuthRequests from "../../../fetch/AuthRequests";
import LoginPayload from "../../../Interfaces/LoginPayload";

function LoginForm(): JSX.Element {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // Pegando a rota que o usuário tentou acessar
  const from = (location.state as any)?.from || "/";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErro("");

    const login: LoginPayload = { email, senha };

    try {
      const resposta = await AuthRequests.login(login);
      if (resposta && (resposta.token || resposta.auth === true)) {
        // salva o token
        localStorage.setItem("token", resposta.token ?? "");
        // redireciona para onde o usuário queria ir
        navigate(from, { replace: true });
      } else {
        setErro("Email ou senha incorretos.");
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Erro desconhecido";
      setErro(msg.includes("Falha na autenticação") ? "Email ou senha incorretos." : msg);
    }
  };

  return (
    <section className={estilo["form-section"]}>
      <h3>LOGIN</h3>
      <form className={estilo["form-login"]} onSubmit={handleSubmit}>
        <div className={estilo["input-group"]}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Informe seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={estilo["input-group"]}>
          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            placeholder="Informe sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        {erro && <p className={estilo["erro-login"]}>{erro}</p>}

        <button type="submit" className={estilo["login-button"]}>Entrar</button>
      </form>
    </section>
  );
}

export default LoginForm;
