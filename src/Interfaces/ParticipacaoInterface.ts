/**
 * Interface para representar os dados da participação recebidos da API
*/
interface ParticipacaoDTO {
    idParticipacao: number;
    idTrabalho: number;
    idVoluntario: number;
    quantidadeVagas: number;
    duracao: string;
    atividadeTrabalho: string;
}

export default ParticipacaoDTO;