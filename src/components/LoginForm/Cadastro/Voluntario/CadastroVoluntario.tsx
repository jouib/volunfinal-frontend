import { useState, ChangeEvent, FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../Voluntario/CadastroVoluntario.css';
import Cabecalho from '../../../Cabecalho/Cabecalho';
import { SERVER_CFG } from '../../../../appConfig'; // usa os endpoints centralizados

export default function Cadastro() {
  // Estados para armazenar os dados do formulário
  const [cpf, setCpf] = useState('');
  const [username, setUsername] = useState('');
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [endereco, setEndereco] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState(''); // senha front
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [imagemPerfil, setImagemPerfil] = useState<File | null>(null);
  const [erroSenha, setErroSenha] = useState(''); // mensagem de erro de senha

  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const redirect = (searchParams.get('redirect') || 'voluntario').toLowerCase();

  // Monta URL do endpoint corretamente
  const endpoint = `${SERVER_CFG.SERVER_URL.replace(/\/$/, '')}${SERVER_CFG.API_ENDPOINTS.CADASTRO_VOLUNTARIO.startsWith('/') ? SERVER_CFG.API_ENDPOINTS.CADASTRO_VOLUNTARIO : '/' + SERVER_CFG.API_ENDPOINTS.CADASTRO_VOLUNTARIO}`;

  // Captura imagem de perfil
  function handleImagemChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files && event.target.files.length > 0) {
      setImagemPerfil(event.target.files[0]);
    }
  }

  // Envia formulário para backend
  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    // Validação de senha (frontend)
    if (senha !== confirmarSenha) {
      setErroSenha('As senhas não coincidem!');
      return;
    }
    if (senha.length < 6) {
      setErroSenha('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    // Validação opcional de data
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dataNascimento)) {
      alert('Data de nascimento inválida. Use o formato AAAA-MM-DD.');
      return;
    }

    // Prepara FormData para envio (incluindo arquivo)
    const formData = new FormData();
    if (imagemPerfil) formData.append('imagem_perfil', imagemPerfil);

    formData.append('cpf', cpf);
    formData.append('nome', nome);
    formData.append('sobrenome', sobrenome);
    formData.append('dataNascimento', dataNascimento);
    formData.append('endereco', endereco);
    formData.append('email', email);
    formData.append('telefone', telefone);
    formData.append('senha', senha);

    console.log('Enviando cadastro para:', endpoint);
    console.log('Dados (sem senha):', { cpf, nome, sobrenome, email, dataNascimento, endereco, telefone, username, imagemPerfil: imagemPerfil ? imagemPerfil.name : 'Sem imagem' });

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: formData, // não setar Content-Type manualmente
      });

      const respostaTexto = await res.text();
      let respostaJson: any = null;
      try {
        respostaJson = JSON.parse(respostaTexto);
      } catch {}

      if (!res.ok) {
        console.error('Erro do servidor:', respostaJson || respostaTexto);
        alert(`Erro ao cadastrar: ${respostaJson?.erro || respostaTexto || 'Erro desconhecido'}`);
        return;
      }

      alert(respostaJson?.mensagem || 'Cadastro realizado com sucesso!');

      // Limpa campos
      setCpf('');
      setUsername('');
      setNome('');
      setSobrenome('');
      setDataNascimento('');
      setEndereco('');
      setEmail('');
      setTelefone('');
      setSenha('');
      setConfirmarSenha('');
      setImagemPerfil(null);
      setErroSenha('');

      navigate(`/tabelas?aba=voluntario`);
    } catch (error) {
      console.error('Erro completo:', error);
      alert('Erro ao cadastrar: ' + (error as Error).message);
    }
  }

  return (
    <>
      <Cabecalho />
      <section className="form-section">
        <h3>Cadastro de {redirect.charAt(0).toUpperCase() + redirect.slice(1)}</h3>

        <form className="form-login" onSubmit={handleSubmit}>
          <label>
            CPF
            <input type="text" placeholder="Informe o seu CPF" value={cpf} onChange={(e) => setCpf(e.target.value)} required />
          </label>

          <label>
            Nome de Usuário
            <input type="text" placeholder="Crie um nome de usuário" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </label>

          <label>
            Nome
            <input type="text" placeholder="Informe o seu primeiro nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
          </label>

          <label>
            Sobrenome
            <input type="text" placeholder="Informe o seu sobrenome" value={sobrenome} onChange={(e) => setSobrenome(e.target.value)} required />
          </label>

          <label>
            Data de Nascimento
            <input type="date" placeholder="dd/mm/aaaa" value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} required />
          </label>

          <label>
            Endereço
            <input type="text" placeholder="Informe o seu endereço" value={endereco} onChange={(e) => setEndereco(e.target.value)} required />
          </label>

          <label>
            E-mail
            <input type="email" placeholder="Informe o seu e-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <label>
            Telefone
            <input type="tel" placeholder="Informe o seu número de telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} required />
          </label>

          <label>
            Senha
            <input type="password" placeholder="Crie uma senha (mínimo 6 caracteres)" value={senha} onChange={(e) => { setSenha(e.target.value); setErroSenha(''); }} required />
          </label>

          <label>
            Confirmar Senha
            <input type="password" placeholder="Repita a senha" value={confirmarSenha} onChange={(e) => { setConfirmarSenha(e.target.value); setErroSenha(''); }} required />
          </label>

          {erroSenha && <div className="erro-senha">{erroSenha}</div>}

          <label htmlFor="imagemPerfil" className="upload-label">{imagemPerfil ? imagemPerfil.name : 'Escolha sua imagem de perfil'}</label>
          <input id="imagemPerfil" type="file" accept="image/*" onChange={handleImagemChange} />

          <button type="submit">CADASTRAR</button>
        </form>
      </section>
    </>
  );
}
