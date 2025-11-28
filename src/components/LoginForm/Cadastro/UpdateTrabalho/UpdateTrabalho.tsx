import { JSX, useEffect, useState } from "react";
import estilo from "./UpdateTrabalho.module.css";
import TrabalhoRequests from "../../../../fetch/TrabalhoRequests";

interface FormDataTrabalho {
    idTrabalho: number;
    nomeTrabalho: string;
    ongResponsavel: string;
    localizacao: string;
    dataInicio: string;
    dataTermino: string;
}

function UpdateTrabalho({ idTrabalho }: { idTrabalho: number }): JSX.Element {
    const [formData, setFormData] = useState<FormDataTrabalho>({
        idTrabalho: idTrabalho,
        nomeTrabalho: "",
        ongResponsavel: "",
        localizacao: "",
        dataInicio: "",
        dataTermino: "",
    });

    useEffect(() => {
        const fetchTrabalho = async () => {
            try {
                const trabalho = await TrabalhoRequests.consultaTrabalho(formData.idTrabalho);

                if (trabalho) {
                    setFormData({
                        idTrabalho: formData.idTrabalho,
                        nomeTrabalho: trabalho.nomeTrabalho || "",
                        ongResponsavel: trabalho.ongResponsavel || "",
                        localizacao: trabalho.localizacao || "",
                        dataInicio: trabalho.dataInicio
                            ? new Date(trabalho.dataInicio).toISOString().split("T")[0]
                            : "",
                        dataTermino: trabalho.dataTermino
                            ? new Date(trabalho.dataTermino).toISOString().split("T")[0]
                            : "",
                    });
                }
            } catch (error) {
                console.error("Erro ao buscar dados do trabalho:", error);
            }
        };

        fetchTrabalho();
    }, []);

    const handleChange = (campo: string, valor: string) => {
        setFormData({ ...formData, [campo]: valor });
    };

    const handleSubmit = async (form: FormDataTrabalho) => {
        const formDataToSend = {
            ...form,
            dataInicio: form.dataInicio ? new Date(form.dataInicio) : undefined,
            dataTermino: form.dataTermino ? new Date(form.dataTermino) : undefined,
        };

        const resposta = await TrabalhoRequests.enviarFormularioAtualizacaoTrabalho(formDataToSend);

        if (resposta) {
            alert("Trabalho atualizado com sucesso.");
        } else {
            alert("Erro ao atualizar trabalho.");
        }
    };

    return (
        <section className={estilo["sec-form-trabalho"]}>
            <h1>Atualizar Trabalho</h1>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit(formData);
                }}
                className={estilo["form-voluntario"]}
            >
                <div className={estilo["input-group"]}>
                    <label>
                        Nome do Trabalho
                        <input
                            type="text"
                            name="nomeTrabalho"
                            value={formData.nomeTrabalho}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("nomeTrabalho", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo["input-group"]}>
                    <label>
                        Ong Responsável
                        <input
                            type="text"
                            name="ongResponsavel"
                            value={formData.ongResponsavel}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("ongResponsavel", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo["input-group"]}>
                    <label>
                        Localização
                        <input
                            type="text"
                            name="localizacao"
                            value={formData.localizacao}
                            required
                            minLength={3}
                            onChange={(e) => handleChange("localizacao", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo["input-group"]}>
                    <label>
                        Data de Início
                        <input
                            type="date"
                            name="dataInicio"
                            value={formData.dataInicio}
                            onChange={(e) => handleChange("dataInicio", e.target.value)}
                        />
                    </label>
                </div>

                <div className={estilo["input-group"]}>
                    <label>
                        Data de Término
                        <input
                            type="date"
                            name="dataTermino"
                            value={formData.dataTermino}
                            onChange={(e) => handleChange("dataTermino", e.target.value)}
                        />
                    </label>
                </div>

                <input type="submit" value="ENVIAR" />
            </form>
        </section>
    );
}

export default UpdateTrabalho;
