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
                <label>
                    Email
                    <input 
                        type="email"
                        placeholder='Informe o seu email'
                        className={estilo['input-email-login']}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />    
                </label>

                <label>
                    Senha
                    <input 
                        type="password"
                        placeholder='Informe sua senha'
                        className={estilo['input-password-login']}
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        required
                    />    
                </label>

                <input 
                    type="submit"
                    value="Entrar"
                    className={estilo['input-button-login']}
                />
            </form>
        </section>
    );
}

export default LoginForm;