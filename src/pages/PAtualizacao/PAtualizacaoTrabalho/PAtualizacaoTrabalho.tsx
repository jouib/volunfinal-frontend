import { JSX } from 'react';
import Cabecalho from '../../../components/Cabecalho/Cabecalho';
import UpDateTrabalho from '../../../components/LoginForm/Cadastro/UpdateTrabalho/UpdateTrabalho';
import { useParams } from 'react-router-dom';

function PAtualizacaoTrabalho(): JSX.Element {
    const { idTrabalho } = useParams();

    return (
        <div className='pagina-grid'>
            <Cabecalho/>
            <UpDateTrabalho idTrabalho={Number(idTrabalho)}/>
        </div>
    );
}

export default PAtualizacaoTrabalho;