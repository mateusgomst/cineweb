import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Room } from '../../types';
import { createRoom, deleteRoom, getRooms, updateRoom } from '../../services/api';

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [identifier, setIdentifier] = useState('');
  const [capacity, setCapacity] = useState(100);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    const data = await getRooms();
    setRooms(data);
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar rooms.'));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      if (editingId) {
        await updateRoom(editingId, { identifier, capacity });
      } else {
        await createRoom({ identifier, capacity });
      }
      setIdentifier('');
      setCapacity(100);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar room.');
    }
  };

  const handleEdit = (room: Room) => {
    setEditingId(room.id);
    setIdentifier(room.identifier);
    setCapacity(room.capacity);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setIdentifier('');
    setCapacity(100);
    setError('');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Excluir sala?')) return;
    try {
      await deleteRoom(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir room.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Rooms</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form className="row g-2 mb-3 align-items-end" onSubmit={handleSubmit}>
        <div className="col-md-4">
          <label className="form-label mb-1">Identificador da sala</label>
          <input className="form-control" placeholder="Identificador" value={identifier} onChange={(e) => setIdentifier(e.target.value)} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Capacidade</label>
          <input className="form-control" type="number" min={1} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} required />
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
      {editingId && <div className="alert alert-info py-2">Editando sala #{editingId}</div>}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Identifier</th>
            <th>Capacity</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr key={room.id}>
              <td>{room.id}</td>
              <td>{room.identifier}</td>
              <td>{room.capacity}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(room)} type="button">Editar</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(room.id)} type="button">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
