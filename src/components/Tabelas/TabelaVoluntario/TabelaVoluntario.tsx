//import React, { useState, useEffect } from 'react';
import { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import VoluntarioRequests from '../../../fetch/VoluntarioRequests';
import estilo from './TabelaVoluntario.module.css'; 
import VoluntarioDTO from '../../../Interfaces/VoluntarioInterface';
import { APP_ROUTES } from '../../../appConfig';
import Cabecalho from '../../Cabecalho/Cabecalho';
import { Link } from 'react-router-dom';

function TabelaVoluntario() {
    const [voluntarios, setVoluntarios] = useState<VoluntarioDTO[]>([]);

    useEffect(() => {
        VoluntarioRequests.listarVoluntario()
            .then(lista => {
                if (Array.isArray(lista)) setVoluntarios(lista);
                else if (lista) setVoluntarios([lista]);
                else setVoluntarios([]);
            })
            .catch(err => console.error('Erro ao buscar voluntários:', err));
    }, []);

    const deletar = async (voluntario: VoluntarioDTO) => {
        const confirmar = window.confirm(`Deseja mesmo remover o voluntario ${voluntario.nome} ${voluntario.sobrenome}?`);
    
        if(confirmar && typeof voluntario.idVoluntario === 'number') {
            const removido = await VoluntarioRequests.removerVoluntario(voluntario.idVoluntario);
            if(removido) {
                window.location.reload(); // atualizar a página
            } else {
                alert('Erro ao remover voluntario');
            }
        } else if(confirmar) {
            alert('ID do voluntario inválido.');
        }
    }

    const formatarData = (dataStr?: string) => {
        if (!dataStr) return '-';
        const data = new Date(dataStr);
        if (isNaN(data.getTime())) return '-';
        return `${String(data.getDate()).padStart(2, '0')}/${String(data.getMonth() + 1).padStart(2, '0')}/${data.getFullYear()}`;
    };

    return (
        <>
            <Cabecalho />

            <Link to={APP_ROUTES.ROUTE_CADASTRO_VOLUNTARIO} className={estilo['anc-pag-cadastro']}>
                CADASTRAR VOLUNTÁRIO
            </Link>

            <div className={estilo['botoes-tabelas']}>
                <button onClick={() => window.location.href = '/tabelas?aba=voluntario'}>Voluntários</button>
                <button onClick={() => window.location.href = '/tabelas?aba=trabalho'}>Trabalhos</button>
                <button onClick={() => window.location.href = '/tabelas?aba=participacao'}>Participações</button>
            </div>

            <main className={estilo['table-voluntario-container']}>
                <div className={estilo['acoes-tabela']}>
                    <Link to="/cadastro/voluntario" className={estilo['adicionar']}>
                        Adicionar
                    </Link>
                    <Link to="/tabelas" className={estilo['voltar']}>
                        Voltar
                    </Link>
                </div>

                <h1 className={estilo['h1-titulo']}>Mural de Voluntários</h1>

                <DataTable
                    value={voluntarios}
                    paginator
                    rows={5}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: '50rem' }}
                    paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                    currentPageReportTemplate="{first} a {last} de {totalRecords}"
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
                    field="idVoluntario"
                    header="Ação"
                    headerStyle={{backgroundColor: '#FBED9B', color: '#000' }}
                    style={{ width: '10%', color: '#fd0000ff' }}
                    body={(rowData) => (
                        <>
                            <button
                                style={{ width: '100%' }}
                                onClick={() => deletar(rowData)}
                            >Deletar</button>

                            <button 
                            style={{ width: '100%' }}
                            onClick={() => window.location.href = `/atualizar/voluntario/${rowData.idVoluntario}` }
                            >Atualizar</button>
                        </>
                    )}
                />
                </DataTable>
            </main>
        </>
    );
}

export default TabelaVoluntario;
