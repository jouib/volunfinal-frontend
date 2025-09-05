// Interface que define o formato dos dados vindos da API
export interface MuralTrabalhosDTO {
    status: string;              // Status do trabalho (ex: 'concluido', 'em andamento')
    idMuralTrabalhos: number;    // Identificador único do trabalho
    nomeTrabalho: string;        // Nome do trabalho
    ongResponsavel: string;      // Nome da ONG responsável
    totalVoluntarios: number;    // Total de voluntários inscritos
    dataInicio: string;          // Data de início (string para facilitar conversão)
    dataEncerramento: string;    // Data de encerramento (string para facilitar conversão)
}
