import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Filme, Sala } from '../../types';
import { sessaoSchema } from '../../schemas/validation';
import type { SessaoFormData } from '../../schemas/validation';
import { createSessao, getFilmes, getSalas } from '../../services/api';

export default function FormSessao() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [salas, setSalas] = useState<Sala[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    horarioExibicao: '',
    filmeId: '',
    salaId: ''
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const [filmesData, salasData] = await Promise.all([
        getFilmes(),
        getSalas()
      ]);
      setFilmes(filmesData);
      setSalas(salasData);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      alert('Erro ao carregar filmes e salas');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      console.log('Dados do formulário:', formData);
      
      // Validar campos preenchidos
      if (!formData.filmeId) {
        setErrors(prev => ({ ...prev, filmeId: 'Selecione um filme' }));
        return;
      }
      
      if (!formData.salaId) {
        setErrors(prev => ({ ...prev, salaId: 'Selecione uma sala' }));
        return;
      }
      
      if (!formData.horarioExibicao) {
        setErrors(prev => ({ ...prev, horarioExibicao: 'Informe a data e horário' }));
        return;
      }
      
      // Validar data não retroativa
      const dataExibicao = new Date(formData.horarioExibicao);
      const agora = new Date();
      
      if (dataExibicao <= agora) {
        setErrors(prev => ({ ...prev, horarioExibicao: 'A data da sessão não pode ser retroativa' }));
        return;
      }
      
      // Criar sessão mantendo IDs como estão (strings ou números)
      const sessaoData = {
        horarioExibicao: formData.horarioExibicao,
        filmeId: formData.filmeId,
        salaId: formData.salaId
      };
      
      console.log('Enviando para API:', sessaoData);
      
      await createSessao(sessaoData as any);
      alert('Sessão agendada com sucesso!');
      navigate('/sessoes');
    } catch (error: any) {
      console.error('Erro completo:', error);
      alert('Erro ao agendar sessão: ' + (error.message || 'Erro desconhecido'));
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h3 className="mb-0">
              <i className="bi bi-calendar-event me-2"></i>
              Agendar Sessão
            </h3>
          </div>
          <div className="card-body">
            {filmes.length === 0 || salas.length === 0 ? (
              <div className="alert alert-warning">
                <i className="bi bi-exclamation-triangle me-2"></i>
                {filmes.length === 0 && 'Cadastre filmes primeiro. '}
                {salas.length === 0 && 'Cadastre salas primeiro.'}
              </div>
            ) : null}
            
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="filmeId" className="form-label">Filme *</label>
                <select
                  className={`form-select ${errors.filmeId ? 'is-invalid' : ''}`}
                  id="filmeId"
                  name="filmeId"
                  value={formData.filmeId}
                  onChange={handleChange}
                  disabled={filmes.length === 0}
                >
                  <option value="">Selecione um filme...</option>
                  {filmes.map(filme => (
                    <option key={filme.id} value={filme.id}>
                      {filme.titulo}
                    </option>
                  ))}
                </select>
                {errors.filmeId && <div className="invalid-feedback">{errors.filmeId}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="salaId" className="form-label">Sala *</label>
                <select
                  className={`form-select ${errors.salaId ? 'is-invalid' : ''}`}
                  id="salaId"
                  name="salaId"
                  value={formData.salaId}
                  onChange={handleChange}
                  disabled={salas.length === 0}
                >
                  <option value="">Selecione uma sala...</option>
                  {salas.map(sala => (
                    <option key={sala.id} value={sala.id}>
                      Sala {sala.numero} - {sala.capacidade} lugares
                    </option>
                  ))}
                </select>
                {errors.salaId && <div className="invalid-feedback">{errors.salaId}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="horarioExibicao" className="form-label">Data e Horário *</label>
                <input
                  type="datetime-local"
                  className={`form-control ${errors.horarioExibicao ? 'is-invalid' : ''}`}
                  id="horarioExibicao"
                  name="horarioExibicao"
                  value={formData.horarioExibicao}
                  onChange={handleChange}
                />
                {errors.horarioExibicao && <div className="invalid-feedback">{errors.horarioExibicao}</div>}
              </div>

              <div className="d-flex gap-2">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={filmes.length === 0 || salas.length === 0}
                >
                  <i className="bi bi-check-circle me-2"></i>
                  Agendar
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate('/sessoes')}
                >
                  <i className="bi bi-x-circle me-2"></i>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
