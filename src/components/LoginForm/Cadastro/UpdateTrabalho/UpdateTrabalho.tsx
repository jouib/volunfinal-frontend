import { JSX, useEffect, useState } from "react";
import estilo from "./UpdateTrabalho.module.css"
import TrabalhoRequests from "../../../../fetch/TrabalhoRequests";


function UpdateTrabalho({ idTrabalho }: { idTrabalho: number }): JSX.Element {
        const [formData, setFormData] = useState({
        idTrabalho: idTrabalho,
        nomeTrabalho: '',
        ongResponsavel: '',
        localizacao: '',
        dataInicio: '',
        dataTermino: ''
    });

    // busca informações do aluno para preencher o formulário
    useEffect(() => {
        const fetchTrabalho = async () => { //função para obter dados do aluno
            try{
                const trabalho = await TrabalhoRequests.consultarTrabalho(formData);
                if(trabalho){
                    setFormData({
                            idTrabalho: formData.idTrabalho,
                            nomeTrabalho: trabalho.nomeTrabalho || '',
                            ongResponsavel: trabalho.ongResponsavel || '',
                            localizacao: trabalho.localizacao || '',
                            dataInicio: trabalho.dataInicio?.toDateString() || '',
                            dataTermino: trabalho.dataTermino?.toDateString()|| ''

                    })
                }
            } catch (error) {
                console.error(`Erro ao buscar dados do trabalho. ${error}`);
            }

            fetchTrabalho();
        }
    }, [])

        const handleChange = (nome: string, valor: string) => {
        setFormData({ ...formData, [nome]: valor });
    };

        const handleSubmit = async (formData: { idTrabalho: number; nomeTrabalho: string; ongResponsavel: string; dataInicio: string; dataTermino: string;}) => {
            const formDataToSend = {
                 ...formData,
                 dataInicio: formData.dataInicio ? 
                    new Date(formData.dataInicio) : undefined,
                
                dataTermino: formData.dataTermino ?
                new Date(formData.dataTermino) : undefined
}

            const resposta = await TrabalhoRequests.enviarFormularioAtualizacaoTrabalho(formDataToSend);
            if (resposta) {
                alert('Trabalho cadastrado com sucesso.');
            } else {
                alert('Erro ao cadastrar trabalho.');
            }
        }

    return(
        <section className={estilo['sec-form-trabalho']}>
            <h1>Atualizar Trabalho</h1>
            <form 
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit(formData);
                 }}
                className={estilo['form-voluntario']}
            >
                <div className={estilo['input-group']}>
                    <label htmlFor="NomeTrabalho">
                        Nome do Trabalho
                        <input
                            type="text"
                            name="nomeTrabalho"
                            id="nomeTrabalho"
                            value={formData.nomeTrabalho}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("nomeTrabalho", e.target.value)}
                        />
                        </label>
                </div>
                    

                <div className={estilo['input-group']}>
                    <label htmlFor="">
                        Ong Responsável
                        <input
                            type="text"
                            name="ongResponsavel"
                            id="ongResponsavel"
                            value={formData.ongResponsavel}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("ongResponsavel", e.target.value)}
                        />
                    </label>
                </div>

                 <div className={estilo['input-group']}>
                    <label htmlFor="">
                        Localização
                        <input
                            type="text"
                            name="localizacao"
                            id="localizao"
                            value={formData.localizacao}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("localizacao", e.target.value)}
                        />
                    </label>
                </div>


                <div className={estilo['input-group']}>
                    <label htmlFor="">
                        Data de Inicio
                        <input
                            type="date"
                            name="dataInicio"
                            id="dataInicio"
                            value={formData.dataInicio}
                            onChange={(e) => handleChange("dataInicio", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo['input-group']}>
                    <label htmlFor="">
                        Data de Termino
                        <input
                            type="date"
                            name="dataTermino"
                            id="dataTermino"
                            value={formData.dataTermino}
                            onChange={(e) => handleChange("dataTermino", e.target.value)}
                        />
                    </label>                
                </div>

                <input type="submit" value="ENVIAR" />  
            </form>
        </section>        
        
    )
} 


export default UpdateTrabalho;