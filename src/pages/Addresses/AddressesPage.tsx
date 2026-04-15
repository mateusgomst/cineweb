import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Address, User } from '../../types';
import {
  createAddress,
  deleteAddress,
  getAddresses,
  getStoredRole,
  getStoredUser,
  getUsers,
  updateAddress,
} from '../../services/api';

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [formData, setFormData] = useState({ street: '', number: 0, city: '', state: '', zipCode: '', userId: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const role = getStoredRole();
  const currentUser = getStoredUser();
  const isAdmin = role === 'ADMIN';

  const load = async () => {
    const addressesData = await getAddresses();
    setAddresses(addressesData);

    if (isAdmin) {
      const usersData = await getUsers();
      setUsers(usersData);
      return;
    }

    if (currentUser) {
      setUsers([currentUser]);
      setFormData((prev) => ({ ...prev, userId: currentUser.id }));
    }
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar addresses.'));
  }, [isAdmin, currentUser?.id]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      if (editingId) {
        await updateAddress(editingId, formData);
      } else {
        await createAddress(formData);
      }
      setFormData({ street: '', number: 0, city: '', state: '', zipCode: '', userId: '' });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar address.');
    }
  };

  const handleEdit = (address: Address) => {
    setEditingId(address.id);
    setFormData({
      street: address.street,
      number: address.number,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      userId: address.userId,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ street: '', number: 0, city: '', state: '', zipCode: '', userId: '' });
    setError('');
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Excluir endereco?')) return;
    try {
      await deleteAddress(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir address.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Addresses</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <form className="row g-2 mb-3 align-items-end" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <label className="form-label mb-1">Rua</label>
          <input className="form-control" placeholder="Rua" value={formData.street} onChange={(e) => setFormData((prev) => ({ ...prev, street: e.target.value }))} required />
        </div>
        <div className="col-md-1">
          <label className="form-label mb-1">Numero</label>
          <input className="form-control" type="number" min={1} value={formData.number || ''} onChange={(e) => setFormData((prev) => ({ ...prev, number: Number(e.target.value) }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Cidade</label>
          <input className="form-control" placeholder="Cidade" value={formData.city} onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))} required />
        </div>
        <div className="col-md-1">
          <label className="form-label mb-1">UF</label>
          <input className="form-control" placeholder="UF" maxLength={2} value={formData.state} onChange={(e) => setFormData((prev) => ({ ...prev, state: e.target.value.toUpperCase() }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">CEP</label>
          <input className="form-control" placeholder="CEP" value={formData.zipCode} onChange={(e) => setFormData((prev) => ({ ...prev, zipCode: e.target.value }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Usuario dono</label>
          {isAdmin ? (
            <select className="form-select" value={formData.userId} onChange={(e) => setFormData((prev) => ({ ...prev, userId: e.target.value }))} required>
              <option value="">Usuario</option>
              {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
            </select>
          ) : (
            <input className="form-control" value={currentUser?.name ?? ''} disabled />
          )}
        </div>
        <div className="col-md-1">
          <button className="btn btn-primary w-100" type="submit">{editingId ? 'Atualizar' : 'Salvar'}</button>
        </div>
        {editingId && (
          <div className="col-md-2">
            <button className="btn btn-outline-secondary w-100" type="button" onClick={handleCancelEdit}>Cancelar</button>
          </div>
        )}
      </form>

      {editingId && <div className="alert alert-info py-2">Editando endereco</div>}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Rua</th>
            <th>Cidade</th>
            <th>UF</th>
            <th>Usuario</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {addresses.map((address) => (
            <tr key={address.id}>
              <td>{address.street}, {address.number}</td>
              <td>{address.city}</td>
              <td>{address.state}</td>
              <td>{address.user?.name ?? address.userId}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(address)} type="button">Editar</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(address.id)} type="button">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
