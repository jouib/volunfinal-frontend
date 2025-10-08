import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import VoluntarioRequests from '../../../fetch/VoluntarioRequests';
import estilo from './TabelaVoluntario.module.css'; 
import VoluntarioDTO from '../../../Interfaces/VoluntarioInterface';
import { APP_ROUTES } from '../../../appConfig';
import Cabecalho from '../../Cabecalho/Cabecalho';

function TabelaVoluntario() {
    const [voluntarios, setVoluntarios] = useState<VoluntarioDTO[]>([]);

    useEffect(() => {
        VoluntarioRequests.listarVoluntario()
            .then(lista => setVoluntarios(Array.isArray(lista) ? lista : []))
            .catch(err => console.error('Erro ao buscar voluntários:', err));
    }, []);

    const deletar = async (voluntario: VoluntarioDTO) => {
        if (!window.confirm(`Tem certeza que deseja remover o voluntário ${voluntario.nome} ${voluntario.sobrenome}?`)) return;
        if (typeof voluntario.idVoluntario !== 'number') {
            alert('ID do Voluntário inválido.');
            return;
        }

        const removido = await VoluntarioRequests.removerVoluntario(voluntario.idVoluntario);
        if (removido) window.location.reload();
        else alert('Erro ao remover voluntário');
    };

    const formatarData = (dataStr: string) => {
        const data = new Date(dataStr);
        return `${String(data.getDate()).padStart(2,'0')}/${String(data.getMonth()+1).padStart(2,'0')}/${data.getFullYear()}`;
    };

    return (
        <>
            <Cabecalho />

            <a href={APP_ROUTES.ROUTE_CADASTRO_VOLUNTARIO} className={estilo['anc-pag-cadastro']}>
                CADASTRAR VOLUNTÁRIO
            </a>

            <div className={estilo['botoes-tabelas']}>
                <button onClick={() => window.location.href = '/tabelas?aba=voluntario'}>Voluntários</button>
                <button onClick={() => window.location.href = '/tabelas?aba=trabalho'}>Trabalhos</button>
                <button onClick={() => window.location.href = '/tabelas?aba=participacao'}>Participações</button>
            </div>

            <main className={estilo['table-voluntario-container']}>
                <div className={estilo['acoes-tabela']}>
                    <button className={estilo['adicionar']} onClick={() => window.location.href = '/cadastro/voluntario'}>
                        Adicionar
                    </button>
                    <button className={estilo['voltar']} onClick={() => window.location.href = '/tabelas'}>
                        Voltar
                    </button>
                </div>

                <h1 className={estilo['h1-titulo']}>Mural de Voluntários</h1>

                <DataTable
                    value={voluntarios}
                    paginator
                    rows={5}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: '50rem' }}
                    paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                    currentPageReportTemplate="{first} de {last} total {totalRecords}"
                    className={estilo['data-table']}
                >
                    <Column field="nome" header="Nome" headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }} />
                    <Column field="sobrenome" header="Sobrenome" headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }} />
                    <Column field="endereco" header="Endereço" headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }} />
                    <Column field="email" header="E-mail" headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }} />
                    <Column field="telefone" header="Telefone" headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }} />
                    <Column
                        field="dataNascimento"
                        header="Data Nascimento"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }}
                        body={(rowData) => formatarData(rowData.dataNascimento)}
                    />
                    <Column
                        header="Ações"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000' }}
                        body={(rowData) => (
                            <button style={{ width: '100%' }} onClick={() => deletar(rowData)}>
                                DELETAR
                            </button>
                        )}
                        style={{ width: '15%' }}
                    />
                </DataTable>
            </main>
        </>
    );
}

export default TabelaVoluntario;
