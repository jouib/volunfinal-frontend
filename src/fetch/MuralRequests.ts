/**
 * Classe responsável por fazer requisições à API do mural de trabalhos
 */
import { SERVER_CFG } from "../appConfig"; // Configurações do servidor
import { MuralTrabalhosDTO } from "../Interfaces/MuralInterface";

class MuralRequests {
    private serverURL: string;               // URL base do servidor da API
    private routeListaMural: string;     // Endpoint para listar os Trabalhos
    private routeCadastraTrabalhoMural: string;   // Endpoint para cadastrar novo Trabalho
    private routeAtualizaTrabalhoMural: string;   // Endpoint para atualizar Trabalho
    private routeRemoveTrabalhoMural: string;     // Endpoint para remover Trabalho

    constructor() {
        this.serverURL = SERVER_CFG.SERVER_URL; // URL do servidor
        this.routeListaMural = '/lista/trabalhos';   // Endpoint de listagem
        this.routeCadastraTrabalhoMural = '/trabalhoMural/novo';
        this.routeAtualizaTrabalhoMural = '/atualizar/muraltrabalho/:idMuralTrabalhos';
        this.routeRemoveTrabalhoMural = '/remover/trabalhoMural';
    }

    /**
     * Lista todos os trabalhos do mural
     * @returns Array de MuralTrabalhosDTO ou null em caso de erro
     */
    async listarMuralTrabalhos(): Promise<MuralTrabalhosDTO[] | null> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaMural}`);

            if (respostaAPI.ok) {
                const listaDeTrabalhos: MuralTrabalhosDTO[] = await respostaAPI.json();
                return listaDeTrabalhos;
            }

            return null;
        } catch (error) {
            console.error(`Erro ao fazer a consulta de trabalhos do mural: ${error}`);
            return null;
        }
    }

    /**
     * Envia os dados do formulário de trabalho para cadastro na API
     * @param formMuralTrabalho Objeto com os dados do novo trabalho
     */
    async enviaFormularioMuralTrabalho(formMuralTrabalho: MuralTrabalhosDTO): Promise<boolean> {
        const token = localStorage.getItem('token');

        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeCadastraTrabalhoMural}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-access-token': `${token}`
                },
                body: JSON.stringify(formMuralTrabalho)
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

    /**
     * Remove um trabalho existente a partir do seu ID
     * @param idTrabalho Identificador do trabalho a ser removido
     */
    async removerTrabalhoMural(idMuralTrabalhos: number): Promise<boolean> {
        const token = localStorage.getItem('token');
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeRemoveTrabalhoMural}?idMuralTrabalhos=${idMuralTrabalhos}`, {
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

// Exporta uma instância pronta da classe para uso direto
export default new MuralRequests();
