import { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Tooltip } from 'primereact/tooltip';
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
    const [usuarioLogado, setUsuarioLogado] = useState<boolean>(false); // Simulação de login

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
    const trabalhosRecentes = muralTrabalhos.filter(t => t.status !== 'concluido');
    const trabalhosConcluidos = muralTrabalhos.filter(t => t.status === 'concluido');

    return (
        <main className={estilo.cardsContainer}>
            {/* Título da página */}
            <h1 className={estilo['header-tabela-mural']}>Mural de Trabalhos</h1>

            {/* Botão para adicionar trabalho */}
            <div className={estilo['container-botao']}>
                <Tooltip target="#btnAddTrabalho" content="Apenas ONGs ou sedes podem adicionar trabalhos" position="left" />
                <Button
                    id="btnAddTrabalho"
                    label="Adicionar Trabalho"
                    icon="pi pi-plus"
                    className={estilo['botao-adicionar']}
                    disabled={!usuarioLogado} // Só habilita se o usuário estiver logado
                />
            </div>

            {/* Tabela de Trabalhos Recentes */}
            <section className={estilo['secao-tabela']}>
                <h2>Trabalhos Recentes</h2>
                <DataTable
                    value={trabalhosRecentes}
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
                        field="dataInicio"
                        header="Data de Início"
                        body={(row) => row.dataInicio ? new Date(row.dataInicio).toLocaleDateString('pt-BR') : '-'}
                    />
                </DataTable>
            </section>

            {/* Tabela de Trabalhos Concluídos */}
            <section className={estilo['secao-tabela']}>
                <h2>Trabalhos Concluídos</h2>
                <DataTable
                    value={trabalhosConcluidos}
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
                </DataTable>
            </section>
        </main>
    );
}

export default TabelaMuralTrabalhos;
