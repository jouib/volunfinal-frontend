import { JSX } from 'react';
import Cabecalho from '../../../components/Cabecalho/Cabecalho';
import UpDateVoluntario from '../../../components/Formulario/UpDateVoluntario/UpDateVoluntario';
import { useParams } from 'react-router-dom';

function PAtualizacaoVoluntario(): JSX.Element {
    const { idVoluntario } = useParams();

    return (
        <div className="pagina-grid">
            <Cabecalho/>
            <UpDateVoluntario idVoluntario={Number(idVoluntario)}/>
        </div>
    );
}

export default PAtualizacaoVoluntario;