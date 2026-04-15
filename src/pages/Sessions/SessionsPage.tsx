import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Movie, Room, Session } from '../../types';
import { createSession, deleteSession, getMovies, getRooms, getSessions, updateSession } from '../../services/api';

export default function SessionsPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [formData, setFormData] = useState({ movieId: 0, roomId: 0, dateTime: '', ticketPrice: 25 });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    const [sessionsData, moviesData, roomsData] = await Promise.all([getSessions(), getMovies(), getRooms()]);
    setSessions(sessionsData);
    setMovies(moviesData);
    setRooms(roomsData);
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar sessions.'));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      const payload = { ...formData, dateTime: new Date(formData.dateTime).toISOString() };
      if (editingId) {
        await updateSession(editingId, payload);
      } else {
        await createSession(payload);
      }
      setFormData({ movieId: 0, roomId: 0, dateTime: '', ticketPrice: 25 });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar sessao.');
    }
  };

  const handleEdit = (session: Session) => {
    setEditingId(session.id);
    const localDateTime = new Date(session.dateTime).toISOString().slice(0, 16);
    setFormData({
      movieId: session.movieId,
      roomId: session.roomId,
      dateTime: localDateTime,
      ticketPrice: session.ticketPrice,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ movieId: 0, roomId: 0, dateTime: '', ticketPrice: 25 });
    setError('');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Excluir sessao?')) return;
    try {
      await deleteSession(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir sessao.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Sessions</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form className="row g-2 mb-3 align-items-end" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <label className="form-label mb-1">Filme</label>
          <select className="form-select" value={formData.movieId || ''} onChange={(e) => setFormData((prev) => ({ ...prev, movieId: Number(e.target.value) }))} required>
            <option value="">Movie</option>
            {movies.map((movie) => <option key={movie.id} value={movie.id}>{movie.title}</option>)}
          </select>
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Sala</label>
          <select className="form-select" value={formData.roomId || ''} onChange={(e) => setFormData((prev) => ({ ...prev, roomId: Number(e.target.value) }))} required>
            <option value="">Room</option>
            {rooms.map((room) => <option key={room.id} value={room.id}>{room.identifier}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label mb-1">Data e horario</label>
          <input className="form-control" type="datetime-local" value={formData.dateTime} onChange={(e) => setFormData((prev) => ({ ...prev, dateTime: e.target.value }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Preco do ticket</label>
          <input className="form-control" type="number" min={1} step="0.01" value={formData.ticketPrice} onChange={(e) => setFormData((prev) => ({ ...prev, ticketPrice: Number(e.target.value) }))} required />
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
      {editingId && <div className="alert alert-info py-2">Editando sessao #{editingId}</div>}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Movie</th>
            <th>Room</th>
            <th>Data</th>
            <th>Preco</th>
            <th>Tickets</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <tr key={session.id}>
              <td>{session.movie?.title ?? session.movieId}</td>
              <td>{session.room?.identifier ?? session.roomId}</td>
              <td>{new Date(session.dateTime).toLocaleString('pt-BR')}</td>
              <td>R$ {session.ticketPrice.toFixed(2)}</td>
              <td>{session._count?.tickets ?? '-'}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(session)} type="button">Editar</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(session.id)} type="button">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
