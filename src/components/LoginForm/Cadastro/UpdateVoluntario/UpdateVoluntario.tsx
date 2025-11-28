import { JSX, useEffect, useState } from "react";
import estilo from "./UpdateVoluntario.module.css"
import VoluntarioRequests from "../../../../fetch/VoluntarioRequests";


function UpdateVoluntario({ idVoluntario }: { idVoluntario: number }): JSX.Element {
        const [formData, setFormData] = useState({
        idVoluntario: idVoluntario,
        cpf: '',
        nome: '',
        sobrenome: '',
        dataNascimento: '',
        endereco: '',
        email: '',
        telefone: '',
        senha: ''
    });

    // busca informações do aluno para preencher o formulário
    useEffect(() => {
        const fetchVoluntario = async () => { //função para obter dados do aluno
            try{
                const voluntario = await VoluntarioRequests.consultaVoluntario(formData.idVoluntario);
                if(voluntario){
                    setFormData({
                            idVoluntario: idVoluntario,
                            cpf: voluntario.cpf || '',
                            nome: String(voluntario.nome) || '',
                            sobrenome: voluntario.sobrenome || '',
                            dataNascimento: voluntario.dataNascimento?.toDateString() || '',
                            endereco: voluntario.endereco || '',
                            email: voluntario.email || '',
                            telefone: voluntario.telefone || ''  ,
                            senha: voluntario.senha || ''                    
                    })
                }
            } catch (error) {
                console.error(`Erro ao buscar dados do voluntario. ${error}`);
            }

            fetchVoluntario();
        }
    }, [])

        const handleChange = (nome: string, valor: string) => {
        setFormData({ ...formData, [nome]: valor });
    };

        const handleSubmit = async (formData: { idVoluntario: number; cpf: string, nome: string; sobrenome: string; dataNascimento: string; endereco: string; email: string; telefone: string; senha: string; }) => {
            const formDataToSend = {
                 ...formData,
                 dataNascimento: formData.dataNascimento ? 
                    new Date(formData.dataNascimento) : undefined
}

            const resposta = await VoluntarioRequests.enviarFormularioAtualizacaoVoluntario(formDataToSend);
            if (resposta) {
                alert('Voluntario cadastrado com sucesso.');
            } else {
                alert('Erro ao atualizar voluntario.');
            }
        }

    return(
        <section className={estilo['sec-form-voluntario']}>
            <h1>Atualizar Voluntario</h1>
            <form action="post" onSubmit={(e) => { e.preventDefault(); handleSubmit(formData); }}
                className={estilo['form-voluntario']}
            >
                <div className={estilo['input-group']}>
                    <label htmlFor="">
                        Nome
                        <input
                            type="text"
                            name="nome"
                            id="nome"
                            value={formData.nome}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("nome", e.target.value)}
                        />
                    </label>

                    <label htmlFor="">
                        Sobrenome
                        <input
                            type="text"
                            name="sobrenome"
                            id="sobrenome"
                            value={formData.sobrenome}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("sobrenome", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo['input-group']}>
                    <label htmlFor="">
                        Data de Nascimento
                        <input
                            type="date"
                            name="dataNascimento"
                            id="dataNascimento"
                            value={formData.dataNascimento}
                            onChange={(e) => handleChange("dataNascimento", e.target.value)}
                        />
                    </label>

                    <label htmlFor="">
                        Telefone
                        <input
                            type="text"
                            name="telefone"
                            id="telefone"
                            value={formData.telefone}
                            minLength={10}
                            maxLength={13}
                            onChange={(e) => handleChange("telefone", e.target.value)}
                        />
                    </label>
                    <label htmlFor="">
                        CPF
                        <input
                            type="text"
                            name="cpf"
                            id="cpf"
                            value={formData.cpf}
                            minLength={10}
                            maxLength={13}
                            onChange={(e) => handleChange("cpf", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo['input-group']}>
                    <label htmlFor="">
                        Endereço
                        <input
                            type="text"
                            name="endereco"
                            id="endereco"
                            value={formData.endereco}
                            minLength={6}
                            onChange={(e) => handleChange("endereco", e.target.value)}
                        />
                    </label>

                    <label htmlFor="">
                        E-mail
                        <input
                            type="email"
                            name="email"
                            id="email"
                            value={formData.email}
                            minLength={11}
                            onChange={(e) => handleChange("email", e.target.value)}
                        />
                    </label>

                    <label htmlFor="">
                        Senha
                        <input
                            type="password"
                            name="senha"
                            id="senha"
                            value={formData.senha}
                            minLength={11}
                            onChange={(e) => handleChange("senha", e.target.value)}
                        />
                    </label>
                    
                </div>
                <input type="submit" value="ENVIAR" />
            </form>
        </section>        
        
    );
}


export default UpdateVoluntario;