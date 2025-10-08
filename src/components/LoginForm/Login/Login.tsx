import { JSX, useState, FormEvent } from 'react';
import estilo from './LoginForm.module.css';
import AuthRequests from '../../../fetch/AuthRequests';
import LoginPayload from '../../../Interfaces/LoginPayload';

function LoginForm(): JSX.Element {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');

    // envia login pro backend
    const handleSubmit = async (e: FormEvent): Promise<void> => {
        e.preventDefault();
        setErro('');

        const login: LoginPayload = { email, senha };

        try {
            const sucesso = await AuthRequests.login(login);
            if (sucesso) window.location.href = '/';
        } catch (error) {
            const msg = error instanceof Error ? error.message : 'Erro desconhecido';
            setErro(msg.includes('Falha na autenticação') ? 'Email ou senha incorretos.' : msg);
        }
    };

    return (
        <section className={estilo['form-section']}>
            <h3>LOGIN</h3>
            <form className={estilo['form-login']} onSubmit={handleSubmit}>
                <div className={estilo['input-group']}>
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

                {erro && <p className={estilo['erro-login']}>{erro}</p>}

                <button type="submit" className={estilo['login-button']}>Entrar</button>

                <p className={estilo['texto-criar-conta']}>
                    Não tem conta? <span className={estilo['link-criar-conta']}>Crie agora</span>
                </p>
            </form>
        </section>
    );
}

export default LoginForm;
