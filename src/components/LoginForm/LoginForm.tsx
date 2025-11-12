// Importa o tipo JSX do React para definir o tipo de retorno do componente
import { JSX } from 'react';

// Importa os estilos CSS específicos para o formulário de login
import '../LoginForm/LoginForm.css';

// Importa o componente de login
import Login from './Login/Login';

// Componente que representa o formulário de login
function LoginForm(): JSX.Element {
  return (
    <div className="LF-button">
      {/* Renderiza o componente de login */}
      <Login />
    </div>
  );
}

// Exporta o componente para que possa ser usado em outras partes da aplicação
export default LoginForm;
