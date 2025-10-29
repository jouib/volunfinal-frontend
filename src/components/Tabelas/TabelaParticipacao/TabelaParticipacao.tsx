// Importa os hooks e componentes necessários
import { JSX, useEffect, useState } from 'react';

// Importa os componentes da biblioteca PrimeReact
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

// Importa o serviço responsável pelas requisições relacionadas a participações
import ParticipacaoRequests from '../../../fetch/ParticipacaoRequests';

// Importa o arquivo CSS com estilos específicos para este componente
import estilo from './TabelaParticipacao.module.css';
import ParticipacaoDTO from '../../../Interfaces/ParticipacaoInterface';
import Cabecalho from '../../Cabecalho/Cabecalho';

function TabelaParticipacao(): JSX.Element {
    // Estado local para armazenar os dados das participações
    const [participacoes, setParticipacoes] = useState<ParticipacaoDTO[]>([]);

    // Hook useEffect para buscar os dados de participações assim que o componente for montado
    useEffect(() => {
        const fetchParticipacoes = async () => {
            try {
                const listaDeParticipacoes = await ParticipacaoRequests.listarParticipacao();
                const participacoesComId = Array.isArray(listaDeParticipacoes)
                    ? listaDeParticipacoes.map((item, index) => ({ ...item, id: (item as any).id || index }))
                    : [];
                setParticipacoes(participacoesComId);
            } catch (error) {
                console.error(`Erro ao buscar participações: ${error}`);
            }
        };

        fetchParticipacoes();
    }, []);



    // Função para deletar uma participação
    const deletar = async (participacao: ParticipacaoDTO) => {
        const confirmar = window.confirm(`Deseja mesmo remover a participação ${participacao.idParticipacao}?`);
    
        if(confirmar && typeof participacao.idParticipacao === 'number') {
            const removido = await ParticipacaoRequests.removerParticipacao(participacao.idParticipacao);
            if(removido) {
                window.location.reload(); // atualizar a página
            } else {
                alert('Erro ao remover participação.');
            }
        } else if(confirmar) {
            alert('ID do participação inválido.');
        }
    }

    return (
        <>
            <Cabecalho />

            {/* Botões principais de navegação entre tabelas */}
            <div className={estilo['botoes-tabelas']}>
                <button onClick={() => window.location.href = '/tabelas?aba=voluntario'}>Voluntários</button>
                <button onClick={() => window.location.href = '/tabelas?aba=trabalho'}>Trabalhos</button>
                <button onClick={() => window.location.href = '/tabelas?aba=participacao'}>Participações</button>
            </div>

            <main className={estilo['table-participacao-container']}>
                {/* Título da tabela */}
                <h1 className={estilo['header-tabela-participacao']}>Lista de Participações</h1>

                {/* Botões Adicionar e Voltar */}
                <div className={estilo['acoes-tabela']}>
                    <button
                       className={estilo['adicionar']}
                       onClick={() => window.location.href = '/cadastro/participacao' }
                    >
                    Adicionar 
                    </button>
                    <button className={estilo['voltar']} onClick={() => window.location.href = '/tabelas'}>Voltar</button>
                </div>

                {/* Tabela de Participações */}
                <DataTable
                    value={participacoes}
                    paginator
                    rows={5}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: '50rem', margin: '0 auto' }} // centraliza
                    paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                    currentPageReportTemplate="{first} de {last} total {totalRecords}"
                    className={estilo['data-table']}
                >
                    <Column field="idVoluntario" header="Voluntário" />
                    <Column field="idTrabalho" header="Trabalho" />
                    <Column field="quantidadeVagas" header="Quantidade de Vagas" />
                    <Column field="duracao" header="Duração" />
                    <Column field="atividadeTrabalho" header="Atividade do Trabalho" />
                    <Column field="statusParticipacaoVoluntario" header="Status da Participação" style={{ width: '15%' }} />
                    <Column 
                    field="idParticipacao"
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
                            onClick={() => window.location.href = `/atualizar/participacao/${rowData.idParticipacao}` }
                            >Atualizar</button>
                        </>
                    )}
                />
                </DataTable>
            </main>
        </>
    );

}

export default TabelaParticipacao;
