import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Cabecalho from '../../components/Cabecalho/Cabecalho';
import './UserPerfil.css';

const UserPerfil = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [avatar, setAvatar] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setNome(user.nome ?? '');
      setEmail(user.email ?? '');
      setTelefone(user.telefone ?? '');
      setAvatar(user.avatarUrl ?? '');
    }
  }, [user]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("edit") === "true") setIsEditing(true);
  }, [location.search]);

  const handleImageChange = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setAvatar(base64);

      try {
        await updateUser({ avatarUrl: base64 });
        console.log("Imagem atualizada com sucesso");
      } catch (err) {
        console.log("Erro ao atualizar imagem", err);
      }
    };

    reader.readAsDataURL(file);
  };

  const salvar = async () => {
    setIsSaving(true);

    try {
      await updateUser({
        nome,
        email,
        telefone,
        avatarUrl: avatar,
      });

      setIsEditing(false);
      navigate("/perfil");
    } catch (err) {
      console.log("Erro ao salvar", err);
    } finally {
      setIsSaving(false);
    }
  };

  const cancelar = () => {
    if (user) {
      setNome(user.nome ?? '');
      setEmail(user.email ?? '');
      setTelefone(user.telefone ?? '');
      setAvatar(user.avatarUrl ?? '');
    }
    setIsEditing(false);
    navigate("/perfil");
  };

  return (
    <>
      <Cabecalho />

      <div className="perfil-container">
        <div className="perfil-header">
          <h2>{isEditing ? "Editar Perfil" : "Meu Perfil"}</h2>
          <button onClick={() => { logout(); navigate("/"); }} className="logout-btn">
            Sair
          </button>
        </div>

        <div className="avatar-section">
          <img src={avatar || "/default-avatar.png"} className="avatar" />

          {isEditing && (
            <input type="file" accept="image/*" onChange={handleImageChange} />
          )}
        </div>

        {isEditing ? (
          <div className="edit-form">
            <div className="form-group">
              <label>Nome:</label>
              <input value={nome} onChange={(e) => setNome(e.target.value)} disabled={isSaving} />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} disabled={isSaving} />
            </div>

            <div className="form-group">
              <label>Telefone:</label>
              <input value={telefone} onChange={(e) => setTelefone(e.target.value)} disabled={isSaving} />
            </div>

            <div className="button-group">
              <button onClick={salvar} className="save-btn" disabled={isSaving}>
                {isSaving ? "Salvando..." : "Salvar"}
              </button>
              <button onClick={cancelar} className="cancel-btn" disabled={isSaving}>
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <div className="info-section">
            <p><strong>Nome:</strong> {user?.nome}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Telefone:</strong> {user?.telefone}</p>

            <div className="button-group">
              <button onClick={() => navigate("/perfil?edit=true")} className="edit-btn">
                Editar Perfil
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default UserPerfil;
