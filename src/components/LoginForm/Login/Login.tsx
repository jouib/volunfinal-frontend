import { JSX, useState, FormEvent } from 'react';
import estilo from './LoginForm.module.css';
import AuthRequests from '../../../fetch/AuthRequests';

interface LoginData {
    email: string;
    senha: string;
}

function LoginForm(): JSX.Element {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const handleSubmit = async (e: FormEvent): Promise<void> => {
        e.preventDefault();
        const login: LoginData = { email, senha };
        
        try {
            if (await AuthRequests.login(login)) {
                window.location.href = '/';
            }
        } catch (error) {
            console.error('Erro ao tentar fazer login:', error);
            alert('Erro ao fazer login, verifique se email e/ou senha estão corretos.');
        }
    };

    return (
        <section className={estilo['form-section']}>
            <h3>LOGIN</h3>
            <form className={estilo['form-login']} onSubmit={handleSubmit}>
                
                {/* Campo de Email */}
                <div className={estilo['input-group']}>
                    <label htmlFor="email">Email</label>
                    <input 
                        id="email"
                        type="email"
                        placeholder="Informe o seu email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                {/* Campo de Senha */}
                <div className={estilo['input-group']}>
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

                {/* Botão de login */}
                <button type="submit" className={estilo['login-button']}>
                    Entrar
                </button>

                {/* Link para criar conta */}
                <p className={estilo['texto-criar-conta']}>
                    Não tem conta? <span className={estilo['link-criar-conta']}>Crie agora</span>
                </p>
            </form>
        </section>
    );
}

export default LoginForm;
