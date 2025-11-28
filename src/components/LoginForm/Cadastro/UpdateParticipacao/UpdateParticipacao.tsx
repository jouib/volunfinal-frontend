import { JSX, useEffect, useState } from "react";
import estilo from "./UpdateParticipacao.module.css"
import ParticipacaoRequests from "../../../../fetch/ParticipacaoRequests";
import { useParams } from "react-router-dom";


function UpdateParticipacao({ }: { idParticipacao: string }): JSX.Element {
        const [formData, setFormData] = useState({
        idParticipacao: '',
        idTrabalho: '',
        idVoluntario: '',
        quantidadeVagas: '',
        duracao: '',
        atividadeTrabalho: ''
    });
        useParams();

    // busca informações do aluno para preencher o formulário
    useEffect(() => {
        const fetchParticipacao = async () => { //função para obter dados do aluno
            try{
                const participacao = await ParticipacaoRequests.consultaParticipacao(formData.idParticipacao);
                if(participacao){
                    setFormData({
                            idParticipacao: formData.idParticipacao,
                            idTrabalho: formData.idTrabalho,
                            idVoluntario: formData.idVoluntario,
                            quantidadeVagas: formData.quantidadeVagas,
                            duracao: participacao.duracao || '',
                            atividadeTrabalho: participacao.atividadeTrabalho || ''                   
                    })
                }
            } catch (error) {
                console.error(`Erro ao buscar dados da participação. ${error}`);
            }

            fetchParticipacao();
        }
    }, [])

        const handleChange = (nome: string, valor: string) => {
        setFormData({ ...formData, [nome]: valor });
    };

        const handleSubmit = async (formData: { idParticipacao: string; idTrabalho: string; idVoluntario:string; quantidadeVagas: string; duracao: string; atividadeTrabalho: string;  }) => {
            const formDataToSend = {
                 ...formData,
                 duracao: formData.duracao ? 
                    new Date(formData.duracao) : undefined
}

            const resposta = await ParticipacaoRequests.enviarFormularioAtualizacaoParticipacao(formDataToSend);
            if (resposta) {
                alert('Participacao cadastrado com sucesso.');
            } else {
                alert('Erro ao cadastrar participcao.');
            }
        }

    return(
        <section className={estilo['sec-form-participacao']}>
            <h1>Atualizar participação</h1>
            <form action="post" onSubmit={(e) => { e.preventDefault(); handleSubmit({
                idTrabalho: formData.idTrabalho,
                idVoluntario: formData.idTrabalho,
                idParticipacao: formData.idParticipacao,
                quantidadeVagas: formData.quantidadeVagas,
                duracao: formData.duracao,
                atividadeTrabalho: formData.atividadeTrabalho
            });
         }}
                className={estilo['form-participacao']}
            >
                <div className={estilo['input-group']}>
                    <label htmlFor="">
                        Id do Trabalho
                        <input
                            type="number"
                            name="IdTrabalho"
                            id="IdTrabalho"
                            value={formData.idTrabalho}
                            required
                            onChange={(e) => handleChange("idTrabalho", e.target.value)}
                        />
                    </label>

                    <label htmlFor="">
                        Id do Voluntário
                        <input
                            type="number"
                            name="idVoluntario"
                            id="idVoluntario"
                            value={formData.idVoluntario}
                            required
                            onChange={(e) => handleChange("idVoluntario", e.target.value)}
                        />
                    </label>

                     <label htmlFor="">
                        Id da Participação
                        <input
                            type="number"
                            name="idParticipacao"
                            id="idParticipacao"
                            value={formData.idParticipacao}
                            required
                            onChange={(e) => handleChange("idParticipacao", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo['input-group']}>
                     <label htmlFor="">
                        Quantidade de Vagas
                        <input
                            type="number"
                            name="quantidadeVagas"
                            id="quantidadeVagas"
                            value={formData.quantidadeVagas}
                            required
                            onChange={(e) => handleChange("quantidadeVagas", e.target.value)}
                        />
                    </label>

                    <label htmlFor="">
                        Duração
                        <input
                            type="string"
                            name="duracao"
                            id="duracao"
                            value={formData.duracao}
                            onChange={(e) => handleChange("duracao", e.target.value)}
                        />
                    </label>

                </div>

                <div className={estilo['input-group']}>
                    <label htmlFor="">
                        Atividade do Trabalho
                        <input
                            type="text"
                            name="atividadeTrabalho"
                            id="atividadeTrabalho"
                            value={formData.atividadeTrabalho}
                            onChange={(e) => handleChange("atividadeTrabalho", e.target.value)}
                        />
                    </label>
                    
                </div>
                <input type="submit" value="ENVIAR" />
            </form>
        </section>        
        
    );
}


export default UpdateParticipacao;