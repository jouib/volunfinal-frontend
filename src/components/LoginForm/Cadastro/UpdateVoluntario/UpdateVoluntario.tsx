import { useEffect, useState, JSX } from "react";
import { useNavigate } from "react-router-dom"; // <-- IMPORTANTE
import estilo from "./UpdateVoluntario.module.css";
import VoluntarioRequests from "../../../../fetch/VoluntarioRequests";

function UpdateVoluntario({ idVoluntario }: { idVoluntario: number }): JSX.Element {

    const navigate = useNavigate(); // <-- CRIA O NAVEGADOR

    const [formData, setFormData] = useState({
        idVoluntario: idVoluntario,
        cpf: "",
        nome: "",
        sobrenome: "",
        dataNascimento: "",
        endereco: "",
        email: "",
        telefone: "",
        senha: ""
    });

    useEffect(() => {
        const fetchVoluntario = async () => {
            try {
                const voluntario = await VoluntarioRequests.consultaVoluntario(idVoluntario);

                console.log("Voluntário recebido da API:", voluntario);

                if (voluntario) {
                    setFormData({
                        idVoluntario,
                        cpf: voluntario.cpf || "",
                        nome: voluntario.nome || "",
                        sobrenome: voluntario.sobrenome || "",
                        dataNascimento: voluntario.dataNascimento
                            ? new Date(voluntario.dataNascimento).toISOString().substring(0, 10)
                            : "",
                        endereco: voluntario.endereco || "",
                        email: voluntario.email || "",
                        telefone: voluntario.telefone || "",
                        senha: voluntario.senha || ""
                    });
                }
            } catch (error) {
                console.error("Erro ao carregar voluntário:", error);
            }
        };

        fetchVoluntario();
    }, [idVoluntario]);

    const handleChange = (campo: string, valor: string) => {
        setFormData((prev) => ({
            ...prev,
            [campo]: valor
        }));
    };

    console.log("ID enviado:", formData.idVoluntario);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const formDataToSend = {
            ...formData,
            dataNascimento: formData.dataNascimento
                ? new Date(formData.dataNascimento)
                : undefined
        };

        const resposta = await VoluntarioRequests.enviarFormularioAtualizacaoVoluntario(formDataToSend);

        if (resposta) {
            alert("Voluntário atualizado com sucesso!");
            navigate("/voluntarios"); // <-- REDIRECIONA PARA A TABELA
        } else {
            alert("Erro ao atualizar voluntário.");
        }
    };

    return (
        <section className={estilo["sec-form-voluntario"]}>
            <h1>Atualizar Voluntário</h1>

            <form className={estilo["form-voluntario"]} onSubmit={handleSubmit}>

                <div className={estilo["input-group"]}>
                    <label>
                        Nome
                        <input
                            type="text"
                            value={formData.nome}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("nome", e.target.value)}
                        />
                    </label>

                    <label>
                        Sobrenome
                        <input
                            type="text"
                            value={formData.sobrenome}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("sobrenome", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo["input-group"]}>
                    <label>
                        Data de Nascimento
                        <input
                            type="date"
                            value={formData.dataNascimento}
                            onChange={(e) => handleChange("dataNascimento", e.target.value)}
                        />
                    </label>

                    <label>
                        Telefone
                        <input
                            type="text"
                            value={formData.telefone}
                            minLength={10}
                            maxLength={13}
                            onChange={(e) => handleChange("telefone", e.target.value)}
                        />
                    </label>

                    <label>
                        CPF
                        <input
                            type="text"
                            value={formData.cpf}
                            minLength={11}
                            maxLength={11}
                            onChange={(e) => handleChange("cpf", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo["input-group"]}>
                    <label>
                        Endereço
                        <input
                            type="text"
                            value={formData.endereco}
                            minLength={6}
                            onChange={(e) => handleChange("endereco", e.target.value)}
                        />
                    </label>

                    <label>
                        E-mail
                        <input
                            type="email"
                            value={formData.email}
                            minLength={11}
                            onChange={(e) => handleChange("email", e.target.value)}
                        />
                    </label>

                    <label>
                        Senha
                        <input
                            type="password"
                            value={formData.senha}
                            minLength={6}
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
