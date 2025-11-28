// Importa as configurações do servidor (como a URL base da API)
import { SERVER_CFG } from "../appConfig";
import ParticipacaoDTO from "../Interfaces/ParticipacaoInterface";

/**
 * Classe responsável por fazer as requisições da entidade participação.
 * Com essa classe, conseguimos listar, cadastrar, atualizar e remover participação no sistema.
 */
class ParticipacaoRequests {

    private serverURL: string;                  // Variável para o endereço do servidor
    private routeListaParticipacao: string;      // Variável para a rota de listagem de participação
    private routeCadastraParticipacao: string;    // Variável para a rota de cadastro de participação
    private routeAtualizaParticipacao: string;    // Variável para a rota de atualiação de participação
    private routeRemoveParticipacao: string;      // Variável para a rota de remoção da participação

    /**
     * O construtor é executado automaticamente quando a classe é instanciada.
     * Ele define as rotas e configurações iniciais, com base na configuração do servidor.
     */
    constructor() {
        this.serverURL = SERVER_CFG.SERVER_URL;               // Endereço do servidor web
        this.routeListaParticipacao = '/lista/participacao';    // Rota para buscar todos os participação
        this.routeCadastraParticipacao = '/participacao/novo';    // Rota para cadastrar um novo participação
        this.routeRemoveParticipacao = '/remover/participacao';    // Rota para remover um participação
        this.routeAtualizaParticipacao = 'atualizar/participacao/:idParticipacao';// Rota para atualizar um participação existente
    }

    /**
     * Método assíncrono que faz uma requisição GET para a API buscando todos os participação cadastrados.
     * @returns Um objeto JSON contendo a lista de participação, ou null em caso de erro
     */
    async listarParticipacao(): Promise<ParticipacaoDTO | null> {
        try {
            // Envia a requisição para a rota de listagem de participação
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaParticipacao}`);

            // Verifica se a resposta foi bem-sucedida (status HTTP 200-299)
            if (respostaAPI.ok) {
                // Converte a resposta em JSON
                const listaDeParticipacao: ParticipacaoDTO = await respostaAPI.json();

                // Retorna a lista obtida
                return listaDeParticipacao;
            }

            // retorna um valor nulo caso o servidor não envie a resposta
            return null;
        } catch (error) {
            // Exibe o erro no console, útil para depuração
            console.error(`Erro ao fazer a consulta de participações: ${error}`);

            // Retorna null em caso de falha
            return null;
        }
    }

    async consultaParticipacao(idParticipacao: number): Promise<ParticipacaoDTO | null> {
        const token = localStorage.getItem('token');

        try {
            console.log('fazendo consulta');
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaParticipacao}?idParticipacao=${idParticipacao}`, {
                headers: {
                    'x-access-token': `${token}`
                }
            });

            console.log('resposta: ' + JSON.stringify(respostaAPI));

            // Verifica se a resposta foi bem-sucedida (status HTTP 200-299)
            if (respostaAPI.ok) {
                // converte a reposta para um JSON
                const participacao: ParticipacaoDTO = await respostaAPI.json();
                // retorna a resposta
                return participacao;
            } else {
                throw new Error("Não foi possível listar as participações");
            }
        } catch (error) {
            console.error(`Erro ao fazer a consulta de participacao: ${error}`);
            return null;
        }
    }

    async enviaFormularioParticipacao(formParticipacao: string): Promise<boolean> {
        const token = localStorage.getItem('token'); // recupera o token do localStorage
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeCadastraParticipacao}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-access-token': `${token}`
                },
                body: formParticipacao
            });

            if(!respostaAPI.ok) {
                throw new Error('Erro ao fazer requisição com o servidor.');
            }

            return true;
        } catch (error) {
            console.error(`Erro ao enviar o formulário. ${error}`);
            return false;
        }
    }

    async removerParticipacao(idParticipacao: number): Promise<boolean> {
        const token = localStorage.getItem('token');
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeRemoveParticipacao}?idParticipacao=${idParticipacao}`, {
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

    async enviarFormularioAtualizacaoParticipacao(formParticipacao: ParticipacaoDTO): Promise<boolean> {
        const token = localStorage.getItem('token');

        try {
            const respostaAPI =
            await fetch(`${this.serverURL}${this.routeAtualizaParticipacao}
                ?idParticipacao=${formParticipacao.idParticipacao}`, {
                    method: 'PUT',
                    headers: {
                        'Content-type': 'application/json',
                        'x-access-token': `${token}`
                    },
                    body: JSON.stringify(formParticipacao)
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
}

// Exporta a classe já instanciada, pronta para ser utilizada em outras partes do sistema
export default new ParticipacaoRequests();