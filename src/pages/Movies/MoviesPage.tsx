import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Genre, Movie } from '../../types';
import { createMovie, deleteMovie, getGenres, getMovies, updateMovie } from '../../services/api';

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [formData, setFormData] = useState({ title: '', genreId: 0, duration: 90, ageRating: '14' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    const [moviesData, genresData] = await Promise.all([getMovies(), getGenres()]);
    setMovies(moviesData);
    setGenres(genresData);
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar movies.'));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      if (editingId) {
        await updateMovie(editingId, formData);
      } else {
        await createMovie(formData);
      }
      setFormData({ title: '', genreId: 0, duration: 90, ageRating: '14' });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar movie.');
    }
  };

  const handleEdit = (movie: Movie) => {
    setEditingId(movie.id);
    setFormData({
      title: movie.title,
      genreId: movie.genreId,
      duration: movie.duration,
      ageRating: movie.ageRating,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ title: '', genreId: 0, duration: 90, ageRating: '14' });
    setError('');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Excluir filme?')) return;
    try {
      await deleteMovie(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir movie.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Movies</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form className="row g-2 mb-3 align-items-end" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <label className="form-label mb-1">Titulo</label>
          <input className="form-control" placeholder="Titulo" value={formData.title} onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Genero</label>
          <select className="form-select" value={formData.genreId || ''} onChange={(e) => setFormData((prev) => ({ ...prev, genreId: Number(e.target.value) }))} required>
            <option value="">Genero</option>
            {genres.map((genre) => <option key={genre.id} value={genre.id}>{genre.name}</option>)}
          </select>
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Duracao</label>
          <input className="form-control" type="number" min={1} value={formData.duration} onChange={(e) => setFormData((prev) => ({ ...prev, duration: Number(e.target.value) }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Classificacao</label>
          <input className="form-control" value={formData.ageRating} onChange={(e) => setFormData((prev) => ({ ...prev, ageRating: e.target.value }))} required />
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
      {editingId && <div className="alert alert-info py-2">Editando filme #{editingId}</div>}

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Titulo</th>
              <th>Genero</th>
              <th>Duracao</th>
              <th>Classificacao</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id}>
                <td>{movie.title}</td>
                <td>{movie.genre?.name ?? movie.genreId}</td>
                <td>{movie.duration} min</td>
                <td>{movie.ageRating}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(movie)} type="button">Editar</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(movie.id)} type="button">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
