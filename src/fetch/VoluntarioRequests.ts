import { SERVER_CFG } from '../../src/appConfig';
import VoluntarioDTO from '../Interfaces/VoluntarioInterface';

/**
 * Classe com a coleção de funções que farão as requisições à API
 * Esta classe representa apenas as requisições da entidade voluntário
 */
class VoluntarioRequests {
    private serverURL: string;               // Endereço do servidor
    private routeListaVoluntarios: string;   // Rota para listar voluntários
    private routeCadastraVoluntario: string; // Rota para cadastrar voluntário
    private routeAtualizaVoluntario: string; // Rota para atualizar voluntário
    private routeRemoveVoluntario: string;   // Rota para remover voluntário
    consultaVoluntario: any;

    /**
     * Construtor que inicializa as variáveis com as URLs e rotas da API
     */
    constructor() {
        this.serverURL = SERVER_CFG.SERVER_URL;              // Endereço do servidor web
        this.routeListaVoluntarios = '/lista/voluntarios';   // Rota para listar voluntários
        this.routeCadastraVoluntario = '/voluntario/novo';   // Rota para cadastro de voluntário
        this.routeRemoveVoluntario = '/remover/voluntario';// Rota para atualização de voluntário
        this.routeAtualizaVoluntario = '/atualizar/voluntario/:idVoluntario'; // Rota para remoção
    }

    /**
     * Método que faz uma requisição à API para cadastrar um novo voluntário.
     */
    async cadastrarVoluntario(dados: {
        cpf: string;
        nome: string;
        sobrenome: string;
        endereco: string;
        email: string;
        telefone: string;
        dataNascimento: string;
    }) {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeCadastraVoluntario}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    cpf: dados.cpf,
                    nome: dados.nome,
                    sobrenome: dados.sobrenome,
                    endereco: dados.endereco,
                    email: dados.email,
                    telefone: dados.telefone,
                    dataNascimento: dados.dataNascimento,
                    statusVoluntario: true
                })
            });

            if (!respostaAPI.ok) {
                console.error("Erro ao cadastrar voluntário:", await respostaAPI.text());
                return null;
            }

            return await respostaAPI.json();
        } catch (error) {
            console.error("Erro ao cadastrar voluntário:", error);
            return null;
        }
    }

    /**
     * Método que faz uma requisição para obter a lista de voluntários cadastrados
     */
    async listarVoluntario(): Promise<VoluntarioDTO | null> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaVoluntarios}`);
            if (respostaAPI.ok) {
                const listaDeVoluntarios: VoluntarioDTO = await respostaAPI.json();
                return listaDeVoluntarios;
            }
            return null;
        } catch (error) {
            console.error(`Erro ao fazer a consulta de voluntários: ${error}`);
            return null;
        }
    }

    async consultarVoluntrio(idVoluntario: number): Promise<VoluntarioDTO | null> {
        const token = localStorage.getItem('token');

        try {
            console.log('fazendo consulta');
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaVoluntarios}?idVoluntario=${idVoluntario}`, {
                headers: {
                    'x-access-token': `${token}`
                }
            });

            console.log('resposta: ' + JSON.stringify(respostaAPI));

            // Verifica se a resposta foi bem-sucedida (status HTTP 200-299)
            if (respostaAPI.ok) {
                // converte a reposta para um JSON
                const voluntario: VoluntarioDTO = await respostaAPI.json();
                // retorna a resposta
                return voluntario;
            } else {
                throw new Error("Não foi possível listar os voluntários");
            }
        } catch (error) {
            console.error(`Erro ao fazer a consulta de voluntario: ${error}`);
            return null;
        }
    }

    /**
     * Envia os dados do formulário voluntário para a API
     */
    async enviaFormularioVoluntario(formVoluntario: string): Promise<boolean> {
        const token = localStorage.getItem('token');
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeCadastraVoluntario}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-access-token': `${token}`
                },
                body: formVoluntario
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

    async enviarFormularioAtualizacaoVoluntario(formVoluntario: VoluntarioDTO): Promise<boolean> {
        const token = localStorage.getItem('token');

        try {
            const respostaAPI =
            await fetch(`${this.serverURL}${this.routeAtualizaVoluntario}
                ?idVoluntario=${formVoluntario.idVoluntario}`, {
                    method: 'PUT',
                    headers: {
                        'Content-type': 'application/json',
                        'x-acess-token': `${token}`
                    },
                    body: JSON.stringify(formVoluntario)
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
     * Remove um voluntário da base de dados
     */
    async removerVoluntario(idVoluntario: number): Promise<boolean> {
        const token = localStorage.getItem('token');
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeRemoveVoluntario}?idVoluntario=${idVoluntario}`, {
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

    /**
     * Atualiza os dados de um voluntário
     */
    async atualizarVoluntario(formVoluntario: VoluntarioDTO): Promise<boolean> {
        const token = localStorage.getItem('token');

        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeAtualizaVoluntario}/${formVoluntario.idVoluntario}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'x-access-token': `${token}`
                },
                body: JSON.stringify(formVoluntario)
            });

            if (!respostaAPI.ok) {
                console.error('Erro ao atualizar voluntário:', await respostaAPI.text());
                throw new Error('Erro ao atualizar voluntário.');
            }

            return true;

        } catch (error) {
            console.error(`Erro ao enviar requisição. ${error}`);
            return false;
        }
    }
}

// Exporta a classe já instanciando um objeto da mesma
export default new VoluntarioRequests();
