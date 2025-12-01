// Importa hooks e tipos do React
import { JSX, useEffect, useState } from 'react';

// Importa os componentes da biblioteca PrimeReact
import { DataTable } from 'primereact/datatable'; // Tabela responsiva com paginação e ordenação
import { Column } from 'primereact/column'; // Representa uma coluna da tabela

// Importa o serviço responsável pelas requisições relacionadas a trabalhos
import TrabalhoRequests from '../../../fetch/TrabalhoRequests';
import { APP_ROUTES } from '../../../appConfig';
import { Link } from 'react-router-dom';
// Importa o arquivo CSS com estilos específicos para este componente
import estilo from './TabelaTrabalho.module.css';
import TrabalhoDTO from '../../../Interfaces/TrabalhosInterface';

// Importa o cabeçalho (mantido conforme o código original)
import Cabecalho from '../../Cabecalho/Cabecalho';

// Declara o componente funcional TabelaTrabalho
function TabelaTrabalho(): JSX.Element {
    // Hook useState para armazenar a lista de trabalhos
    const [trabalhos, setTrabalhos] = useState<TrabalhoDTO[]>([]);

    // Hook useEffect para buscar os trabalhos na primeira renderização do componente
    useEffect(() => {
        const fetchTrabalhos = async () => {
            try {
                const listaDeTrabalhos = await TrabalhoRequests.listarTrabalhos();
                setTrabalhos(Array.isArray(listaDeTrabalhos) ? listaDeTrabalhos : []);
            } catch (error) {
                console.error(`Erro ao buscar trabalhos: ${error}`);
            }
        };

        fetchTrabalhos();
    }, []);

    // Função para deletar um trabalho
    const deletar = async (trabalho: TrabalhoDTO) => {
        const confirmar = window.confirm(`Deseja mesmo remover o trabalho ${trabalho.nomeTrabalho}?`);
    
        if(confirmar && typeof trabalho.idTrabalho === 'number') {
            const removido = await TrabalhoRequests.removerTrabalho(trabalho.idTrabalho);
            if(removido) {
                window.location.reload(); // atualizar a página
            } else {
                alert('Erro ao remover trabalho');
            }
        } else if(confirmar) {
            alert('ID do trabalho inválido.');
        }
    }

    // Retorno JSX
    return (
        <>
            {/* Cabeçalho fixo no topo */}
            <Cabecalho />


            {/* Botões principais de navegação entre tabelas */}
            <div className={estilo['botoes-tabelas']}>
                <button onClick={() => (window.location.href = '/tabelas?aba=voluntario')}>
                    Voluntários
                </button>
                <button onClick={() => (window.location.href = '/tabelas?aba=trabalho')}>
                    Trabalhos
                </button>
                <button onClick={() => (window.location.href = '/tabelas?aba=participacao')}>
                    Participações
                </button>
            </div>

            {/* Conteúdo principal */}
            <main className={estilo['table-trabalho-container']}>
                {/* Título da tabela */}
                <h1 className={estilo['header-tabela-trabalho']}>Lista de Trabalhos</h1>

                {/* Botões Adicionar e Voltar */}
                <div className={estilo['acoes-tabela']}>
                    <button
                        className={estilo['adicionar']}
                        onClick={() => (window.location.href = '/cadastro/trabalho')}
                    >
                        Adicionar
                    </button>
                    <button
                        className={estilo['voltar']}
                        onClick={() => (window.location.href = '/tabelas')}
                    >
                        Voltar
                    </button>
                </div>1

                {/* Componente DataTable da PrimeReact */}
                <DataTable
                    value={trabalhos} // Fonte de dados
                    paginator // Ativa paginação
                    rows={5} // Mostra 5 registros por página
                    rowsPerPageOptions={[5, 10, 25, 50]} // Opções de quantidade
                    tableStyle={{ minWidth: '50rem', margin: '0 auto' }} // Centraliza tabela
                    paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                    currentPageReportTemplate="{first} de {last} total {totalRecords}"
                    className={estilo['data-table']} // Classe CSS personalizada
                >
                    {/* Colunas que representam os atributos do trabalho */}
                    <Column
                        field="nomeTrabalho"
                        header="Nome do Trabalho"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }}
                        style={{ color: '#3c1900' }}
                    />
                    <Column
                        field="ongResponsavel"
                        header="ONG Responsável"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }}
                        style={{ color: '#3c1900' }}
                    />
                    <Column
                        field="localizacao"
                        header="Localização"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }}
                        style={{ color: '#3c1900' }}
                    />
                    <Column
                        field="dataInicio"
                        header="Data de Início"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }}
                        style={{ color: '#3c1900' }}
                        body={(rowData) =>
                            new Date(rowData.dataInicio).toLocaleDateString('pt-BR')
                        }
                    />
                    <Column
                        field="dataTermino"
                        header="Data de Término"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }}
                        style={{ color: '#3c1900' }}
                        body={(rowData) =>
                            new Date(rowData.dataTermino).toLocaleDateString('pt-BR')
                        }
                    />

                    {/* Coluna de ações */}
                    <Column 
                    field="idTrabalho"
                    header="Ação"
                    headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }}
                    style={{ width: '10%', color: '#fd0000ff' }}
                    body={(rowData) => (
                        <>
                            <button
                                style={{ width: '100%' }}
                                onClick={() => deletar(rowData)}
                            >Deletar</button>

                            <button 
                            style={{ width: '100%' }}
                            onClick={() => window.location.href = `/atualizar/trabalho/${rowData.idTrabalho}` }
                            >Atualizar</button>
                        </>
                    )}
                />
                </DataTable>
            </main>
        </>
    );
}

// Exporta o componente para uso em outros arquivos
export default TabelaTrabalho;
