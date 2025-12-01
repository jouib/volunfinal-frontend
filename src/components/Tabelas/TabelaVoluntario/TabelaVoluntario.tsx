import { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import VoluntarioRequests from '../../../fetch/VoluntarioRequests';
import estilo from './TabelaVoluntario.module.css';
import VoluntarioDTO from '../../../Interfaces/VoluntarioInterface';
import { APP_ROUTES } from '../../../appConfig';
import Cabecalho from '../../Cabecalho/Cabecalho';
import { Link, useNavigate } from 'react-router-dom';

function TabelaVoluntario() {
    const [voluntarios, setVoluntarios] = useState<VoluntarioDTO[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchVoluntarios = async () => {
            try {
                const lista = await VoluntarioRequests.listarVoluntario();
                setVoluntarios(Array.isArray(lista) ? lista : lista ? [lista] : []);
            } catch (error) {
                console.error('Erro ao buscar voluntários:', error);
            }
        };

        fetchVoluntarios();
    }, []);

    const deletar = async (voluntario: VoluntarioDTO) => {
        const confirmacao = confirm(`Remover ${voluntario.nome} ${voluntario.sobrenome}?`);

        if (confirmacao && typeof voluntario.idVoluntario === 'number') {
            const removido = await VoluntarioRequests.removerVoluntario(voluntario.idVoluntario);
            if (removido) location.reload();
            else alert('Erro ao remover');
        }
    };

    const formatarData = (data?: string) => {
        if (!data) return '-';
        const d = new Date(data);
        return isNaN(d.getTime()) ? '-' : `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;
    };

    return (
        <>
            <Cabecalho/>


            <div className={estilo['botoes-tabelas']}>
                <button onClick={() => navigate('/tabelas?aba=voluntario')}>Voluntários</button>
                <button onClick={() => navigate('/tabelas?aba=trabalho')}>Trabalhos</button>
                <button onClick={() => navigate('/tabelas?aba=participacao')}>Participações</button>
            </div>

            <main className={estilo['table-voluntario-container']}>
                <h1 className={estilo['h1-titulo']}>Lista de Voluntários</h1>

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
                </div>

                <DataTable
                    value={voluntarios}
                    paginator
                    rows={5}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: '55rem' }}
                    paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                    currentPageReportTemplate="{first} de {last} total {totalRecords}"
                    className={estilo['data-table']}
                >
                    <Column field="nome" header="Nome" />
                    <Column field="sobrenome" header="Sobrenome" />
                    <Column field="endereco" header="Endereço" />
                    <Column field="email" header="E-mail" />
                    <Column field="telefone" header="Telefone" />
                    <Column
                        field="dataNascimento"
                        header="Data Nascimento"
                        body={row => formatarData(row.dataNascimento)}
                    />

                    <Column
                        header="Ações"
                        body={(row) => (
                            <div className={estilo['cel-btn']}>
                                <button onClick={() => deletar(row)}>Deletar</button>
                                <button onClick={() => navigate(`/atualizar/voluntario/${row.idVoluntario}`)}>
                                    Atualizar
                                </button>
                            </div>
                        )}
                        style={{ width: '12rem' }}
                    />
                </DataTable>
            </main>
        </>
    );
}

export default TabelaVoluntario;
