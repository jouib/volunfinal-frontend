// Importa hooks do React
import { useState } from 'react';
import '../Trabalho/CadastroTrabalho.css';
import Cabecalho from '../../../Cabecalho/Cabecalho';
import { useNavigate } from 'react-router-dom';

// Importa a classe de requisições
import TrabalhoRequests from '../../../../fetch/TrabalhoRequests';
import TrabalhoDTO from '../../../../Interfaces/TrabalhosInterface';

function CadastroTrabalho() {
  const navigate = useNavigate();

  // Estados para os campos do formulário
  const [nomeTrabalho, setNomeTrabalho] = useState('');
  const [ongResponsavel, setOngResponsavel] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataTermino, setDataTermino] = useState('');

  // Função para enviar o formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nomeTrabalho || !ongResponsavel || !localizacao || !dataInicio || !dataTermino) {
      alert('Preencha todos os campos antes de enviar.');
      return;
    }

    // Monta o objeto no formato esperado pela API
    const novoTrabalho: TrabalhoDTO = {
      idTrabalho: 0, // o backend vai gerar o ID
      nomeTrabalho,
      ongResponsavel,
      localizacao,
      dataInicio: new Date(dataInicio),
      dataTermino: new Date(dataTermino)
    };

    console.log('Enviando trabalho:', novoTrabalho);

    // Faz o envio via camada de requisições (fetch)
    const sucesso = await TrabalhoRequests.enviaFormularioTrabalho(novoTrabalho);

    if (sucesso) {
      alert('Trabalho cadastrado com sucesso!');
      // limpa os campos
      setNomeTrabalho('');
      setOngResponsavel('');
      setLocalizacao('');
      setDataInicio('');
      setDataTermino('');
      // redireciona pra tabela
      navigate('/tabelas?aba=trabalho');
    } else {
      alert('Erro ao cadastrar trabalho. Tente novamente.');
    }
  };

  return (
    <>
      <Cabecalho />

      <div className="cadastro-trabalho-container">
        <h2>Cadastro de Trabalho</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nome do trabalho:</label>
            <input
              type="text"
              placeholder="Informe o nome do trabalho"
              value={nomeTrabalho}
              onChange={(e) => setNomeTrabalho(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>ONG Responsável:</label>
            <select
              value={ongResponsavel}
              onChange={(e) => setOngResponsavel(e.target.value)}
              required
            >
              <option value="">Selecione a ONG</option>
              <option value="Esperança Viva">Esperança Viva</option>
              <option value="Patas Felizes">Patas Felizes</option>
              <option value="Mãos que curam">Mãos que curam</option>
              <option value="H2Somos">H2Somos</option>
              <option value="Verde para o Futuro">Verde para o Futuro</option>
              <option value="Criança Feliz">Criança Feliz</option>
              <option value="Amor em Ação">Amor em Ação</option>
              <option value="Sorrisos Brilhantes">Sorrisos Brilhantes</option>
              <option value="Cidadania Ativa">Cidadania Ativa</option>
              <option value="Outros">Outro</option>
            </select>
          </div>

          <div className="form-group">
            <label>Localização:</label>
            <select
              value={localizacao}
              onChange={(e) => setLocalizacao(e.target.value)}
              required
            >
              <option value="">Selecione a cidade</option>
              <option value="São Paulo - SP">São Paulo - SP</option>
              <option value="Rio de Janeiro - RJ">Rio de Janeiro - RJ</option>
              <option value="Belo Horizonte - BH">Belo Horizonte - BH</option>
              <option value="Rio Grande do Sul - RS">Rio Grande do Sul - RS</option>
              <option value="Curitiba - PR">Curitiba - PR</option>
              <option value="Salvador - BA">Salvador - BA</option>
              <option value="Fortaleza - CE">Fortaleza - CE</option>
              <option value="Recife - PE">Recife - PE</option>
              <option value="Porto Alegre - POA">Porto Alegre - POA</option>
              <option value="Outros">Outro</option>
            </select>
          </div>

          <div className="form-group">
            <label>Data de Início:</label>
            <input
              type="date"
              value={dataInicio}
              onChange={(e) => setDataInicio(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Data de Término:</label>
            <input
              type="date"
              value={dataTermino}
              onChange={(e) => setDataTermino(e.target.value)}
              required
            />
          </div>

          <button type="submit">Cadastrar Trabalho</button>
        </form>
      </div>
    </>
  );
}

export default CadastroTrabalho;
