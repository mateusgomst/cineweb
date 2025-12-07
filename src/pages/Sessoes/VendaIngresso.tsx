import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { SessaoDetalhada } from '../../types';
import { getSessoesDetalhadas, createIngresso } from '../../services/api';

export default function VendaIngresso() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [sessao, setSessao] = useState<SessaoDetalhada | null>(null);
  const [tipo, setTipo] = useState<'inteira' | 'meia'>('inteira');
  const [loading, setLoading] = useState(true);

  const VALOR_INTEIRA = 30.00;
  const VALOR_MEIA = 15.00;

  useEffect(() => {
    carregarSessao();
  }, [id]);

  const carregarSessao = async () => {
    try {
      const sessoes = await getSessoesDetalhadas();
      // Converter id para número ou string dependendo do tipo
      const sessaoEncontrada = sessoes.find(s => String(s.id) === String(id));
      setSessao(sessaoEncontrada || null);
    } catch (error) {
      console.error('Erro ao carregar sessão:', error);
      alert('Erro ao carregar sessão');
    } finally {
      setLoading(false);
    }
  };

  const handleVenda = async () => {
    if (!sessao) return;

    try {
      const ingresso = {
        valorInteira: VALOR_INTEIRA,
        valorMeia: VALOR_MEIA,
        tipo,
        sessaoId: sessao.id
      };

      await createIngresso(ingresso as any);
      alert(`Ingresso ${tipo} vendido com sucesso!`);
      navigate('/sessoes');
    } catch (error) {
      console.error('Erro ao vender ingresso:', error);
      alert('Erro ao vender ingresso');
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

  if (!sessao) {
    return (
      <div className="alert alert-danger">
        <i className="bi bi-exclamation-triangle me-2"></i>
        Sessão não encontrada
      </div>
    );
  }

  const valorFinal = tipo === 'inteira' ? VALOR_INTEIRA : VALOR_MEIA;

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow">
          <div className="card-header bg-success text-white">
            <h3 className="mb-0">
              <i className="bi bi-ticket-perforated me-2"></i>
              Venda de Ingresso
            </h3>
          </div>
          <div className="card-body">
            <div className="mb-4">
              <h5 className="text-muted">Detalhes da Sessão</h5>
              <hr />
              <p><strong>Filme:</strong> {sessao.filme?.titulo}</p>
              <p><strong>Sala:</strong> {sessao.sala?.numero}</p>
              <p><strong>Horário:</strong> {new Date(sessao.horarioExibicao).toLocaleString('pt-BR')}</p>
            </div>

            <div className="mb-4">
              <label className="form-label"><strong>Tipo de Ingresso</strong></label>
              <div className="btn-group w-100" role="group">
                <input
                  type="radio"
                  className="btn-check"
                  name="tipo"
                  id="inteira"
                  checked={tipo === 'inteira'}
                  onChange={() => setTipo('inteira')}
                />
                <label className="btn btn-outline-primary" htmlFor="inteira">
                  <i className="bi bi-person me-2"></i>
                  Inteira - R$ {VALOR_INTEIRA.toFixed(2)}
                </label>

                <input
                  type="radio"
                  className="btn-check"
                  name="tipo"
                  id="meia"
                  checked={tipo === 'meia'}
                  onChange={() => setTipo('meia')}
                />
                <label className="btn btn-outline-primary" htmlFor="meia">
                  <i className="bi bi-person-badge me-2"></i>
                  Meia - R$ {VALOR_MEIA.toFixed(2)}
                </label>
              </div>
            </div>

            <div className="alert alert-info">
              <h4 className="alert-heading">Total a Pagar</h4>
              <h2 className="mb-0">R$ {valorFinal.toFixed(2)}</h2>
            </div>

            <div className="d-flex gap-2">
              <button
                onClick={handleVenda}
                className="btn btn-success"
              >
                <i className="bi bi-check-circle me-2"></i>
                Confirmar Venda
              </button>
              <button
                onClick={() => navigate('/sessoes')}
                className="btn btn-secondary"
              >
                <i className="bi bi-x-circle me-2"></i>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
