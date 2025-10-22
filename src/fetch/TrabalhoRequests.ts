// Importa as configurações do servidor a partir de um arquivo externo
import { SERVER_CFG } from "../appConfig";
import TrabalhoDTO from "../Interfaces/TrabalhosInterface";


/**
 * Classe responsável por fazer as requisições relacionadas aos Trabalhos
 * Esta classe irá se comunicar com a API para listar, cadastrar, atualizar e remover Trabalhos
 */
class TrabalhoRequests {

    private serverURL: string;               // URL base do servidor da API
    private routeListaTrabalhos: string;     // Endpoint para listar os Trabalhos
    private routeCadastraTrabalho: string;   // Endpoint para cadastrar novo Trabalho
    private routeAtualizaTrabalho: string;   // Endpoint para atualizar Trabalho
    private routeRemoveTrabalho: string;     // Endpoint para remover Trabalho

    /**
     * O construtor define as rotas de acesso à API conforme as configurações do servidor.
     */
    constructor() {
        this.serverURL = SERVER_CFG.SERVER_URL;         // Endereço do servidor web
        this.routeListaTrabalhos = '/lista/trabalho';        // Define a rota para listar os Trabalhos
        this.routeCadastraTrabalho = '/trabalho/novo';        // Define a rota para cadastrar Trabalhos
        this.routeRemoveTrabalho = '/remover/trabalho';    // Define a rota para atualizar Trabalhos
        this.routeAtualizaTrabalho = '/atualizar/trabalho/:idTrabalho';        // Define a rota para remover Trabalhos
    }

    /**
     * Busca a lista de trabalhos cadastrados na API
     * @returns Retorna uma lista de trabalhos ou null em caso de erro
     */
    async listarTrabalhos(): Promise<TrabalhoDTO[] | null> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaTrabalhos}`);

            if (respostaAPI.ok) {
                const listaDeTrabalhos: TrabalhoDTO[] = await respostaAPI.json();
                return listaDeTrabalhos;
            }

            return null;
        } catch (error) {
            console.error(`Erro ao fazer a consulta de trabalhos: ${error}`);
            return null;
        }
    }

    async consultarTrabalho(idTrabalho: number): Promise<TrabalhoDTO | null> {
        const token = localStorage.getItem('token');

        try {
            console.log('fazendo consulta');
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaTrabalhos}?idTrabalho=${idTrabalho}`, {
                headers: {
                    'x-access-token': `${token}`
                }
            });

            console.log('resposta: ' + JSON.stringify(respostaAPI));

            // Verifica se a resposta foi bem-sucedida (status HTTP 200-299)
            if (respostaAPI.ok) {
                // converte a reposta para um JSON
                const trabalho: TrabalhoDTO = await respostaAPI.json();
                // retorna a resposta
                return trabalho;
            } else {
                throw new Error("Não foi possível listar os trabalhos");
            }
        } catch (error) {
            console.error(`Erro ao fazer a consulta de trabalho: ${error}`);
            return null;
        }
    }

    /**
     * Envia os dados do formulário de trabalho para cadastro na API
     * @param formTrabalho Objeto com os dados do novo trabalho
     */
    async enviaFormularioTrabalho(formTrabalho: TrabalhoDTO): Promise<boolean> {
        const token = localStorage.getItem('token');

        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeCadastraTrabalho}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-access-token': `${token}`
                },
                body: JSON.stringify(formTrabalho)
            });

            if (!respostaAPI.ok) {
                throw new Error('Erro ao fazer requisição com o servidor.');
            }

            return true;
        } catch (error) {
            console.error(`Erro ao enviar o formulário. ${error}`);
            return false;
        }
    }

    async enviarFormularioAtualizacaoTrabalho(formTrabalho: TrabalhoDTO): Promise<boolean> {
        const token = localStorage.getItem('token');

        try {
            const respostaAPI =
            await fetch(`${this.serverURL}${this.routeAtualizaTrabalho}
                ?idTrabalho=${formTrabalho.idTrabalho}`, {
                    method: 'PUT',
                    headers: {
                        'Content-type': 'application/json',
                        'x-acess-token': `${token}`
                    },
                    body: JSON.stringify(formTrabalho)
                });

            if(!respostaAPI.ok) {
                throw new Error('Erro ao fazer requisição com servidor');
            }

            return true;            
        } catch (error) {
            console.error(`Erro ao enviar requisição. ${error}`);
            return false;
        }
    }

    /**
     * Atualiza os dados de um trabalho existente
     * @param formTrabalho Objeto com os dados atualizados do trabalho
     */
    async atualizarTrabalho(formTrabalho: TrabalhoDTO): Promise<boolean> {
        const token = localStorage.getItem('token');

        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeAtualizaTrabalho}/${formTrabalho.idTrabalho}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'x-access-token': `${token}`
                },
                body: JSON.stringify(formTrabalho)
            });

            if (!respostaAPI.ok) {
                throw new Error('Erro ao fazer requisição com o servidor.');
            }

            return true;
        } catch (error) {
            console.error(`Erro ao enviar requisição. ${error}`);
            return false;
        }
    }

    /**
     * Remove um trabalho existente a partir do seu ID
     * @param idTrabalho Identificador do trabalho a ser removido
     */
    async removerTrabalho(idTrabalho: number): Promise<boolean> {
        const token = localStorage.getItem('token');
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeRemoveTrabalho}?idTrabalho=${idTrabalho}`, {
                method: 'PUT',
                headers: {
                    'Content-type': 'application/json',
                    'x-access-token': `${token}`
                }
            });

            if(!respostaAPI.ok) {
                throw new Error('Erro ao fazer requisição à API.');
            }

            return true;
        } catch (error) {
            console.error(`Erro ao fazer solicitação. ${error}`);
            return false;
        }
    }
}

// Exporta a classe já instanciada para uso direto
export default new TrabalhoRequests();
