import { JSX, useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import VoluntarioRequests from '../../../fetch/VoluntarioRequests';
import estilo from './TabelaVoluntario.module.css'; 
import VoluntarioDTO from '../../../Interfaces/VoluntarioInterface';
//Importa o cabecalho
import Cabecalho from '../../Cabecalho/Cabecalho'
import { APP_ROUTES } from '../../../appConfig';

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
                console.error(`Erro ao buscar voluntarios: ${error}`); // Exibe erro no console se a requisição falhar
            }
        };

        fetchVoluntarios();  // Executa a função de busca
    }, []); // Array vazio garante que será executado apenas uma vez (montagem do componente)


    /**
     * Função que renderiza um input para edição inline
     * @param field Nome do campo do voluntário
     * @param _rowData Dados do voluntário
     */
    const renderInput = (field: keyof VoluntarioDTO, _rowData: VoluntarioDTO) => (
        <input
            type="text"
            value={(editedVoluntario[field] as string) || ''}
            onChange={e => setEditedVoluntario(prev => ({ ...prev, [field]: e.target.value }))}
        />
    );

    const deletar = async (voluntario: VoluntarioDTO) => {
        const confirmar = window.confirm(`Tem certeza que deseja remover o voluntário ${voluntario.nome} ${voluntario.sobrenome}?`);


        if(confirmar && typeof voluntario.idVoluntario === 'number') {
            const removido = await VoluntarioRequests.removerVoluntario(voluntario.idVoluntario);
            if(removido) {
                window.location.reload(); // atualizar página
            } else {
                alert('Erro ao remover voluntário');
            }
        } else {
            alert('ID do Aluno inválido.')
        }
    }

    return (
        <>
            <Cabecalho />

            <a
                href={APP_ROUTES.ROUTE_CADASTRO_VOLUNTARIO}
                className={estilo['anc-pag-cadastro']}
            >
                CADASTRAR VOLUNTÁRIO
            </a>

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
                        body={(rowData) => (
                            <div className={estilo['td-acoes']}>
                               <button style={{width: '100%'}}onClick={() => deletar(rowData)}>DELETAR</button>
        
                            </div>
                        )}
                        style={{ width: '15%' }}
                    />
                </DataTable>
            </main>
        </>
    );
}

export default TabelaVoluntario;
