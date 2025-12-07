import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Filme } from '../../types';
import { getFilmes, deleteFilme } from '../../services/api';

export default function ListaFilmes() {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarFilmes();
  }, []);

  const carregarFilmes = async () => {
    try {
      const data = await getFilmes();
      setFilmes(data);
    } catch (error) {
      console.error('Erro ao carregar filmes:', error);
      alert('Erro ao carregar filmes');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Deseja realmente excluir este filme?')) {
      try {
        await deleteFilme(id);
        setFilmes(filmes.filter(f => f.id !== id));
        alert('Filme excluído com sucesso!');
      } catch (error) {
        console.error('Erro ao excluir filme:', error);
        alert('Erro ao excluir filme');
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Carregando...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>
          <i className="bi bi-film me-2"></i>
          Filmes
        </h1>
        <Link to="/filmes/novo" className="btn btn-primary">
          <i className="bi bi-plus-circle me-2"></i>
          Novo Filme
        </Link>
      </div>

      {filmes.length === 0 ? (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          Nenhum filme cadastrado
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {filmes.map(filme => (
            <div key={filme.id} className="col">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{filme.titulo}</h5>
                  <p className="card-text text-muted small">{filme.sinopse}</p>
                  <div className="mb-2">
                    <span className="badge bg-primary me-2">{filme.genero}</span>
                    <span className="badge bg-secondary">{filme.classificacao}</span>
                  </div>
                  <p className="card-text">
                    <small className="text-muted">
                      <i className="bi bi-clock me-1"></i>
                      {filme.duracao} min
                    </small>
                  </p>
                  <p className="card-text">
                    <small className="text-muted">
                      <i className="bi bi-calendar me-1"></i>
                      {new Date(filme.dataInicialExibicao).toLocaleDateString()} - {new Date(filme.dataFinalExibicao).toLocaleDateString()}
                    </small>
                  </p>
                </div>
                <div className="card-footer bg-transparent">
                  <button
                    onClick={() => handleDelete(filme.id)}
                    className="btn btn-danger btn-sm"
                  >
                    <i className="bi bi-trash me-1"></i>
                    Excluir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
