import { JSX, useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import VoluntarioRequests from '../../../fetch/VoluntarioRequests';
import estilo from './TabelaVoluntario.module.css'; 
import VoluntarioDTO from '../../../Interfaces/VoluntarioInterface';
import Cabecalho from '../../Cabecalho/Cabecalho';

/**
 * Componente que exibe a tabela de voluntários.
 * Permite listar, editar inline e excluir voluntários diretamente na tabela.
 */
function TabelaVoluntario(): JSX.Element {
    // Estado que armazena a lista de voluntários
    const [voluntarios, setVoluntarios] = useState<VoluntarioDTO[]>([]);
    // Estado que indica qual voluntário está sendo editado
    const [editingId, setEditingId] = useState<number | null>(null);
    // Estado que armazena os dados editados antes de salvar
    const [editedVoluntario, setEditedVoluntario] = useState<Partial<VoluntarioDTO>>({});

    /**
     * useEffect que carrega os voluntários da API quando o componente é montado
     */
    useEffect(() => {
        const fetchVoluntarios = async () => {
            try {
                const lista = await VoluntarioRequests.listarVoluntario(); // Busca todos os voluntários
                setVoluntarios(Array.isArray(lista) ? lista : []); // Atualiza o estado
            } catch (error) {
                console.error('Erro ao buscar voluntários:', error);
            }
        };
        fetchVoluntarios();
    }, []);

    /**
     * Função que exclui um voluntário
     * @param id ID do voluntário a ser excluído
     */
    const excluirVoluntario = async (id: number) => {
        if (!window.confirm('Tem certeza que deseja excluir este voluntário?')) return;

        try {
            await VoluntarioRequests.excluirVoluntario(id); // Chama a API
            setVoluntarios(prev => prev.filter(v => v.id !== id)); // Atualiza o estado removendo o voluntário
        } catch (error) {
            console.error('Erro ao excluir voluntário:', error);
            alert('Erro ao excluir voluntário. Tente novamente.');
        }
    };

    /**
     * Função que inicia a edição de um voluntário
     * @param vol Voluntário a ser editado
     */
    const iniciarEdicao = (vol: VoluntarioDTO) => {
        setEditingId(vol.id); // Define o ID que está em edição
        setEditedVoluntario({ ...vol }); // Preenche os dados atuais para edição
    };

    /**
     * Função que cancela a edição
     */
    const cancelarEdicao = () => {
        setEditingId(null); // Nenhum voluntário em edição
        setEditedVoluntario({}); // Limpa dados editados
    };

    /**
     * Função que salva as alterações de um voluntário
     * @param id ID do voluntário a ser atualizado
     */
    const salvarEdicao = async (id: number) => {
        try {
            await VoluntarioRequests.atualizarVoluntario(id, editedVoluntario); // Atualiza via API
            setVoluntarios(prev =>
                prev.map(v => (v.id === id ? { ...v, ...editedVoluntario } as VoluntarioDTO : v)) // Atualiza o estado local
            );
            cancelarEdicao(); // Sai do modo edição
        } catch (error) {
            console.error('Erro ao atualizar voluntário:', error);
            alert('Erro ao atualizar voluntário. Tente novamente.');
        }
    };

    /**
     * Função que renderiza um input para edição inline
     * @param field Nome do campo do voluntário
     * @param rowData Dados do voluntário
     */
    const renderInput = (field: keyof VoluntarioDTO, rowData: VoluntarioDTO) => (
        <input
            type="text"
            value={(editedVoluntario[field] as string) || ''}
            onChange={e => setEditedVoluntario(prev => ({ ...prev, [field]: e.target.value }))}
        />
    );

    return (
        <>
            <Cabecalho />

            {/* Botões de navegação entre tabelas */}
            <div className={estilo['botoes-tabelas']}>
                <button onClick={() => window.location.href = '/tabelas?aba=voluntario'}>Voluntários</button>
                <button onClick={() => window.location.href = '/tabelas?aba=trabalho'}>Trabalhos</button>
                <button onClick={() => window.location.href = '/tabelas?aba=participacao'}>Participações</button>
            </div>

            <main className={estilo['table-voluntario-container']}>
                {/* Botões de ação fora da tabela */}
                <div className={estilo['acoes-tabela']}>
                    <button className={estilo['adicionar']} onClick={() => window.location.href = '/voluntario/adicionar'}>Adicionar</button>
                    <button className={estilo['voltar']} onClick={() => window.location.href = '/tabelas'}>Voltar</button>
                </div>

                {/* Título da tabela */}
                <h1 className={estilo['h1-titulo']}>Mural de Voluntários</h1>

                {/* Componente DataTable do PrimeReact */}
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
                    {/* Colunas da tabela */}
                    <Column
                        field="nome"
                        header="Nome"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000'}}
                        style={{ width: '15%' }}
                        body={rowData => editingId === rowData.id ? renderInput('nome', rowData) : rowData.nome}
                    />
                    <Column
                        field="sobrenome"
                        header="Sobrenome"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000'}}
                        style={{ width: '15%' }}
                        body={rowData => editingId === rowData.id ? renderInput('sobrenome', rowData) : rowData.sobrenome}
                    />
                    <Column
                        field="endereco"
                        header="Endereço"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000'}}
                        style={{ width: '20%' }}
                        body={rowData => editingId === rowData.id ? renderInput('endereco', rowData) : rowData.endereco}
                    />
                    <Column
                        field="email"
                        header="E-mail"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000'}}
                        style={{ width: '20%' }}
                        body={rowData => editingId === rowData.id ? renderInput('email', rowData) : rowData.email}
                    />
                    <Column
                        field="telefone"
                        header="Telefone"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000'}}
                        style={{ width: '15%' }}
                        body={rowData => editingId === rowData.id ? renderInput('telefone', rowData) : rowData.telefone}
                    />
                    <Column
                        field="dataNascimento"
                        header="Data Nascimento"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000'}}
                        style={{ width: '15%' }}
                        body={rowData => {
                            if (editingId === rowData.id) return renderInput('dataNascimento', rowData);
                            const data = new Date(rowData.dataNascimento);
                            const dia = String(data.getDate()).padStart(2,'0');
                            const mes = String(data.getMonth()+1).padStart(2,'0');
                            const ano = data.getFullYear();
                            return `${dia}/${mes}/${ano}`;
                        }}
                    />

                    {/* Coluna de ações (Editar/Salvar e Excluir/Cancelar) */}
                    <Column
                        header="Ações"
                        headerStyle={{ backgroundColor: '#FBED9B', color: '#000'}}
                        style={{ width: '15%' }}
                        body={rowData => (
                            <div className={estilo['td-acoes']}>
                                {editingId === rowData.id ? (
                                    <>
                                        <button className={estilo['editar']} onClick={() => salvarEdicao(rowData.id)}>Salvar</button>
                                        <button className={estilo['excluir']} onClick={cancelarEdicao}>Cancelar</button>
                                    </>
                                ) : (
                                    <>
                                        <button className={estilo['editar']} onClick={() => iniciarEdicao(rowData)}>Editar</button>
                                        <button className={estilo['excluir']} onClick={() => excluirVoluntario(rowData.id)}>Excluir</button>
                                    </>
                                )}
                            </div>
                        )}
                    />
                </DataTable>
            </main>
        </>
    );
}

export default TabelaVoluntario;
