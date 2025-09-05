/**
 * Classe responsável por fazer requisições à API do mural de trabalhos
 */
import { SERVER_CFG } from "../appConfig"; // Configurações do servidor
import { MuralTrabalhosDTO } from "../Interfaces/MuralInterface";

class MuralRequests {
    private serverURL: string;  // URL base do servidor
    private routeLista: string; // Endpoint para listar trabalhos

    constructor() {
        this.serverURL = SERVER_CFG.SERVER_URL; // URL do servidor
        this.routeLista = '/lista/trabalhos';   // Endpoint de listagem
    }

    /**
     * Lista todos os trabalhos do mural
     * @returns Array de MuralTrabalhosDTO ou null em caso de erro
     */
    async listarMuralTrabalhos(): Promise<MuralTrabalhosDTO[] | null> {
        try {
            const resposta = await fetch(`${this.serverURL}${this.routeLista}`);

            // Verifica se a resposta HTTP foi bem-sucedida
            if (!resposta.ok) {
                console.error(`Erro ao buscar trabalhos: ${resposta.status} - ${resposta.statusText}`);
                return null;
            }

            // Converte a resposta JSON para array de trabalhos
            const dados: MuralTrabalhosDTO[] = await resposta.json();
            return dados;
        } catch (error) {
            console.error(`Erro na requisição: ${error}`);
            return null;
        }
    }
}

// Exporta uma instância pronta da classe para uso direto
export default new MuralRequests();
