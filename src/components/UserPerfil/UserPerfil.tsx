import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Cabecalho from '../../components/Cabecalho/Cabecalho';
import './UserPerfil.css';

const UserPerfil = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [nome, setNome] = useState(user?.nome || '');
  const [email, setEmail] = useState(user?.email || '');
  const [telefone, setTelefone] = useState(user?.telefone || '');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const editMode = searchParams.get('edit') === 'true';
    if (editMode) setIsEditing(true);
  }, [location.search]);

  useEffect(() => {
    setNome(user?.nome || '');
    setEmail(user?.email || '');
    setTelefone(user?.telefone || '');
  }, [user]);

  const handleSave = async () => {
    setIsLoading(true);
    setError('');
    try {
      await updateUser({ nome, telefone });
      setIsEditing(false);
      navigate('/perfil', { replace: true });
    } catch {
      setError('Erro ao atualizar perfil. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const enterEditMode = () => {
    setIsEditing(true);
    navigate('/perfil?edit=true', { replace: true });
  };

  const cancelEdit = () => {
    setIsEditing(false);
    navigate('/perfil', { replace: true });
    setNome(user?.nome || '');
    setTelefone(user?.telefone || '');
  };

  return (
    <>
      <Cabecalho />
      <div className="perfil-container">
        <div className="perfil-header">
          <h2>{isEditing ? 'Editar Perfil' : 'Meu Perfil'}</h2>
          <button onClick={handleLogout} className="logout-btn">Sair</button>
        </div>

        <div className="avatar-section">
          <img 
            src={user?.avatarUrl || '/default-avatar.png'} 
            alt="Avatar" 
            className="avatar"
          />
          {isEditing && (
            <button className="change-avatar-btn">Alterar Foto</button>
          )}
        </div>
        <input 
  type="file"
  onChange={(e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    updateUser({ avatarUrl: url });
  }}
/>


        {isEditing ? (
          <div className="edit-form">
            {error && <div className="error-message">{error}</div>}
            
            <div className="form-group">
              <label>Nome:</label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                value={email}
                disabled
              />
            </div>

            <div className="form-group">
              <label>Telefone:</label>
              <input
                type="tel"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="button-group">
              <button onClick={handleSave} className="save-btn" disabled={isLoading}>
                {isLoading ? 'Salvando...' : 'Salvar'}
              </button>
              <button onClick={cancelEdit} className="cancel-btn" disabled={isLoading}>
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <div className="info-section">
            <p><strong>Nome:</strong> {user?.nome || 'Não informado'}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Telefone:</strong> {user?.telefone || 'Não informado'}</p>

            <div className="button-group">
              <button onClick={enterEditMode} className="edit-btn">Editar Perfil</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default UserPerfil;
