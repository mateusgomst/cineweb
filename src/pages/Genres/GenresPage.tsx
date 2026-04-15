import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Genre } from '../../types';
import { createGenre, deleteGenre, getGenres, updateGenre } from '../../services/api';

export default function GenresPage() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    const data = await getGenres();
    setGenres(data);
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar generos.'));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      if (editingId) {
        await updateGenre(editingId, { name });
      } else {
        await createGenre({ name });
      }
      setName('');
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar genero.');
    }
  };

  const handleEdit = (genre: Genre) => {
    setEditingId(genre.id);
    setName(genre.name);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setName('');
    setError('');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Excluir genero?')) return;
    try {
      await deleteGenre(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir genero.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Generos</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit} className="row g-2 mb-3 align-items-end">
        <div className="col-md-6">
          <label className="form-label mb-1">Nome do genero</label>
          <input className="form-control" placeholder="Nome do genero" value={name} onChange={(e) => setName(e.target.value)} required />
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
      {editingId && (
        <div className="alert alert-info py-2">Editando genero #{editingId}</div>
      )}
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {genres.map((genre) => (
              <tr key={genre.id}>
                <td>{genre.id}</td>
                <td>{genre.name}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(genre)} type="button">Editar</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(genre.id)} type="button">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
