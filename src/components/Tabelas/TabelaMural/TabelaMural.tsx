import { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import estilo from './TabelaMural.module.css';

import { MuralTrabalhosDTO } from '../../../Interfaces/MuralInterface';
import MuralRequests from '../../../fetch/MuralRequests';

/**
 * Componente React que exibe o mural de trabalhos em duas tabelas:
 * - Trabalhos Recentes
 * - Trabalhos Concluídos
 */
function TabelaMuralTrabalhos() {
    // Estado para armazenar os trabalhos do mural
    const [muralTrabalhos, setMuralTrabalhos] = useState<MuralTrabalhosDTO[]>([]);
    const [, setUsuarioLogado] = useState<boolean>(false); // Simulação de login

    // Botões personalizados para paginação
    const paginatorLeft = <Button type="button" icon="pi pi-refresh" text className={estilo.botao} />;
    const paginatorRight = <Button type="button" icon="pi pi-download" text className={estilo.botao} />;

    // Efeito que busca os trabalhos ao montar o componente
    useEffect(() => {
        const fetchMural = async () => {
            const lista = await MuralRequests.listarMuralTrabalhos();
            console.log("Dados recebidos da API:", lista); // DEBUG: verifica se os dados chegam
            setMuralTrabalhos(Array.isArray(lista) ? lista : []);
        };

        fetchMural();
        setUsuarioLogado(true); // Simulação de login
    }, []);

    // Separa os trabalhos recentes e concluídos
    //const trabalhosRecentes = muralTrabalhos.filter(t => t.status !== 'concluido');
    //const trabalhosConcluidos = muralTrabalhos.filter(t => t.status === 'concluido');

    const deletar = async (trabalhoMural: MuralTrabalhosDTO) => {
        const confirmar = window.confirm(`Deseja mesmo remover o trabalho ${trabalhoMural.nomeTrabalho} do mural?`);
    
        if(confirmar && typeof trabalhoMural.idMuralTrabalhos === 'number') {
            const removido = await MuralRequests.removerTrabalhoMural(trabalhoMural.idMuralTrabalhos);
            if(removido) {
                window.location.reload(); // atualizar a página
            } else {
                alert('Erro ao remover trabalho do mural');
            }
        } else if(confirmar) {
            alert('ID do trabalho inválido.');
        }
    }


    return (
        <main className={'table-mural-container'}>
            {/* Título da página */}
            <h1 className={estilo['header-tabela-mural']}>Mural de Trabalhos</h1>

            {/* Tabela de Trabalhos */}
            <section className={estilo['secao-tabela']}>
                <DataTable
                    value={muralTrabalhos}
                    paginator
                    rows={5}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    paginatorLeft={paginatorLeft}
                    paginatorRight={paginatorRight}
                    tableStyle={{ minWidth: '50rem' }}
                    className={estilo['data-table']}
                >
                    <Column field="nomeTrabalho" header="Nome do Trabalho" />
                    <Column field="ongResponsavel" header="ONG Responsável" />
                    <Column field="totalVoluntarios" header="Total Voluntários" />
                    <Column
                        field="dataEncerramento"
                        header="Data de Encerramento"
                        body={(row) => row.dataEncerramento ? new Date(row.dataEncerramento).toLocaleDateString('pt-BR') : '-'}
                    />
                    <Column 
                    field="idTrabalho"
                    header="Ação"
                    headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }}
                    style={{ width: '10%', color: '#fd0000ff' }}
                    body={(rowdata) => (
                        <>
                            <button
                                style={{ width: '100%' }}
                                onClick={() => deletar(rowdata)}
                            >Deletar</button>
                        </>
                    )}
                />
                </DataTable>
            </section>
        </main>
    );
}

export default TabelaMuralTrabalhos;
