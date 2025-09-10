// Importa hooks do React para manipular estados e contexto
import { useState, useContext } from 'react';
// Importa os estilos CSS específicos para o formulário de login
import '../Login/login.css';
// Importa o contexto de autenticação para acessar a função de login
import { AuthContext } from '../../../contexts/AuthContext';

// Declara o componente funcional Login que retorna um elemento JSX
function Login() {
  // Estados para armazenar os dados do formulário
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  // Pega a função de login do contexto
  const { login } = useContext(AuthContext);

  /**
   * Envia o formulário à API invocando o método de login
   * @param e evento de envio do formulário
   */
  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault(); // Evita o recarregamento da página

    try {
      // Chama o login com os dados digitados
      const sucesso = await login({ email, senha });

      if (sucesso) {
        // Se login der certo, redireciona para a página inicial
        window.location.href = '/';
      } else {
        // Caso não seja validado, exibe mensagem
        alert('Usuário ou senha inválidos.');
      }
    } catch (error) {
      // Lança um erro
      console.error('Erro ao tentar realizar login:', error);
      alert('Erro ao fazer login. Verifique seus dados.');
    }
  };

  return (
    // Seção principal que contém o formulário de login, com classe de estilo personalizada
    <div className="form-section">
      {/* Início do formulário com classe de estilo personalizada */}
      <form className="form-login" onSubmit={handleSubmit}>
        {/* Título do formulário */}
        <h2>Login</h2>

        {/* Campo para o e-mail do usuário com rótulo */}
        <label htmlFor="email">Email:</label>
        <input
          type="text" // Define o tipo do input como texto
          id="email"
          value={email} // Valor digitado no campo
          onChange={e => setEmail(e.target.value)} // Atualiza o valor conforme usuário digita
          required // Campo obrigatório
        />

        {/* Campo de senha com rótulo */}
        <div className="input-password">
          <label htmlFor="password">Senha:</label>
          <input
            type="password" // Define o tipo do input como senha
            id="password"
            value={senha} // Valor digitado no campo
            onChange={(e) => setSenha(e.target.value)} // Atualiza o valor conforme usuário digita
            required // Campo obrigatório
          />
        </div>

        {/* Botão para enviar o formulário */}
        <button type="submit" className="login-button">Login</button>

        {/* Frase com link para a página de cadastro */}
        <p className="texto-criar-conta">
          Não possui uma conta?{' '}
          <a href="/cadastro/voluntario" className="link-criar-conta">
            criar conta!
          </a>
        </p>
      </form>
    </div>
  );
}

// Exporta o componente para ser utilizado em outros arquivos do projeto
export default Login;
