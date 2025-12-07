import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { SessaoDetalhada } from '../../types';
import { getSessoesDetalhadas, deleteSessao } from '../../services/api';

export default function ListaSessoes() {
  const [sessoes, setSessoes] = useState<SessaoDetalhada[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarSessoes();
  }, []);

  const carregarSessoes = async () => {
    try {
      const data = await getSessoesDetalhadas();
      setSessoes(data);
    } catch (error) {
      console.error('Erro ao carregar sessões:', error);
      alert('Erro ao carregar sessões');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number | string | undefined) => {
    if (!id) return;
    
    if (window.confirm('Deseja realmente excluir esta sessão?')) {
      try {
        await deleteSessao(id as any);
        setSessoes(sessoes.filter(s => s.id !== id));
        alert('Sessão excluída com sucesso!');
      } catch (error) {
        console.error('Erro ao excluir sessão:', error);
        alert('Erro ao excluir sessão');
      }
    }
  };

  const formatarData = (data: string) => {
    return new Date(data).toLocaleString('pt-BR');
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
          <i className="bi bi-calendar-event me-2"></i>
          Sessões
        </h1>
        <Link to="/sessoes/nova" className="btn btn-primary">
          <i className="bi bi-plus-circle me-2"></i>
          Nova Sessão
        </Link>
      </div>

      {sessoes.length === 0 ? (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          Nenhuma sessão agendada
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {sessoes.map(sessao => (
            <div key={sessao.id} className="col">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">
                    <i className="bi bi-camera-reels me-2"></i>
                    {sessao.filme?.titulo || 'Filme não encontrado'}
                  </h5>
                  <p className="card-text">
                    <i className="bi bi-door-closed me-2"></i>
                    <strong>Sala:</strong> {sessao.sala?.numero || 'N/A'}
                  </p>
                  <p className="card-text">
                    <i className="bi bi-calendar3 me-2"></i>
                    <strong>Horário:</strong> {formatarData(sessao.horarioExibicao)}
                  </p>
                  <p className="card-text">
                    <i className="bi bi-people me-2"></i>
                    <strong>Capacidade:</strong> {sessao.sala?.capacidade || 0} lugares
                  </p>
                </div>
                <div className="card-footer bg-transparent d-flex gap-2">
                  <Link
                    to={`/sessoes/${sessao.id}/venda`}
                    className="btn btn-success btn-sm"
                  >
                    <i className="bi bi-ticket-perforated me-1"></i>
                    Vender Ingresso
                  </Link>
                  <button
                    onClick={() => handleDelete(sessao.id)}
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
