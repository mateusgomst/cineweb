import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Profile, User } from '../../types';
import { createUser, deleteUser, getProfiles, getUsers, updateUser } from '../../services/api';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [formData, setFormData] = useState({ email: '', password: '', name: '', profileId: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    const [usersData, profilesData] = await Promise.all([getUsers(), getProfiles()]);
    setUsers(usersData);
    setProfiles(profilesData);
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar users.'));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      if (editingId) {
        const payload = formData.password
          ? formData
          : {
              email: formData.email,
              name: formData.name,
              profileId: formData.profileId,
            };
        await updateUser(editingId, payload);
      } else {
        await createUser(formData);
      }
      setFormData({ email: '', password: '', name: '', profileId: '' });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar user.');
    }
  };

  const handleEdit = (user: User) => {
    setEditingId(user.id);
    setFormData({
      email: user.email,
      password: '',
      name: user.name,
      profileId: user.profileId,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ email: '', password: '', name: '', profileId: '' });
    setError('');
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Excluir user?')) return;
    try {
      await deleteUser(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir user.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Users</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form className="row g-2 mb-3 align-items-end" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <label className="form-label mb-1">Email</label>
          <input className="form-control" type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Senha</label>
          <input className="form-control" type="password" placeholder="Senha" value={formData.password} onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Nome</label>
          <input className="form-control" placeholder="Nome" value={formData.name} onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Perfil</label>
          <select className="form-select" value={formData.profileId} onChange={(e) => setFormData((prev) => ({ ...prev, profileId: e.target.value }))} required>
            <option value="">Profile</option>
            {profiles.map((profile) => <option key={profile.id} value={profile.id}>{profile.name}</option>)}
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100" type="submit">{editingId ? 'Atualizar' : 'Salvar'}</button>
        </div>
        {editingId && (
          <div className="col-md-1">
            <button className="btn btn-outline-secondary w-100" type="button" onClick={handleCancelEdit}>Cancelar</button>
          </div>
        )}
      </form>
      {editingId && <div className="alert alert-info py-2">Editando usuario</div>}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Profile</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.profile?.name ?? user.profileId}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(user)} type="button">Editar</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(user.id)} type="button">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
