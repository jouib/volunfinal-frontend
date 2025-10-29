import { JSX } from 'react';
import Cabecalho from '../../../components/Cabecalho/Cabecalho';
import UpdateParticipacao from '../../../components/LoginForm/Cadastro/UpdateParticipacao/UpdateParticipacao';
import { useParams } from 'react-router-dom';

function PAtualizacaoParticipacao(): JSX.Element {
    const { idParticipacao } = useParams();

    return (
        <div className="pagina-grid">
            <Cabecalho/>
            <UpdateParticipacao idParticipacao={Number(idParticipacao)}/>
        </div>
    )
};

export default PAtualizacaoParticipacao;