import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Sala } from '../../types';
import { getSalas, deleteSala } from '../../services/api';

export default function ListaSalas() {
  const [salas, setSalas] = useState<Sala[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarSalas();
  }, []);

  const carregarSalas = async () => {
    try {
      const data = await getSalas();
      setSalas(data);
    } catch (error) {
      console.error('Erro ao carregar salas:', error);
      alert('Erro ao carregar salas');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Deseja realmente excluir esta sala?')) {
      try {
        await deleteSala(id);
        setSalas(salas.filter(s => s.id !== id));
        alert('Sala excluída com sucesso!');
      } catch (error) {
        console.error('Erro ao excluir sala:', error);
        alert('Erro ao excluir sala');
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
          <i className="bi bi-door-open me-2"></i>
          Salas
        </h1>
        <Link to="/salas/nova" className="btn btn-primary">
          <i className="bi bi-plus-circle me-2"></i>
          Nova Sala
        </Link>
      </div>

      {salas.length === 0 ? (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          Nenhuma sala cadastrada
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Número</th>
                <th>Capacidade</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {salas.map(sala => (
                <tr key={sala.id}>
                  <td>
                    <i className="bi bi-door-closed me-2"></i>
                    Sala {sala.numero}
                  </td>
                  <td>
                    <i className="bi bi-people me-2"></i>
                    {sala.capacidade} pessoas
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(sala.id)}
                      className="btn btn-danger btn-sm"
                    >
                      <i className="bi bi-trash me-1"></i>
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
