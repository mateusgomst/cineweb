import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Profile } from '../../types';
import { createProfile, deleteProfile, getProfiles, updateProfile } from '../../services/api';

export default function ProfilesPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    const data = await getProfiles();
    setProfiles(data);
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar profiles.'));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      if (editingId) {
        await updateProfile(editingId, { name });
      } else {
        await createProfile({ name });
      }
      setName('');
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar profile.');
    }
  };

  const handleEdit = (profile: Profile) => {
    setEditingId(profile.id);
    setName(profile.name);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setName('');
    setError('');
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Excluir profile?')) return;
    try {
      await deleteProfile(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir profile.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Profiles</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form className="row g-2 mb-3 align-items-end" onSubmit={handleSubmit}>
        <div className="col-md-4">
          <label className="form-label mb-1">Nome do perfil</label>
          <input className="form-control" placeholder="Nome do profile" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100" type="submit">{editingId ? 'Atualizar' : 'Salvar'}</button>
        </div>
        {editingId && (
          <div className="col-md-2">
            <button className="btn btn-outline-secondary w-100" type="button" onClick={handleCancelEdit}>Cancelar</button>
          </div>
        )}
      </form>
      {editingId && <div className="alert alert-info py-2">Editando profile</div>}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Usuarios</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {profiles.map((profile) => (
            <tr key={profile.id}>
              <td>{profile.name}</td>
              <td>{profile.users?.length ?? 0}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(profile)} type="button">Editar</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(profile.id)} type="button">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
