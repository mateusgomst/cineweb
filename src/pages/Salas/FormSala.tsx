import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { salaSchema } from '../../schemas/validation';
import type { SalaFormData } from '../../schemas/validation';
import { createSala } from '../../services/api';

export default function FormSala() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<SalaFormData>({
    numero: 0,
    capacidade: 0
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: Number(value)
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const criarMatrizPoltronas = (capacidade: number): number[][] => {
    // Criar matriz de poltronas (exemplo: 10 fileiras)
    const fileiras = Math.ceil(capacidade / 10);
    const poltronasPorFileira = Math.ceil(capacidade / fileiras);
    const matriz: number[][] = [];
    
    for (let i = 0; i < fileiras; i++) {
      const fileira: number[] = [];
      for (let j = 0; j < poltronasPorFileira; j++) {
        fileira.push(0); // 0 = disponível
      }
      matriz.push(fileira);
    }
    
    return matriz;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      const validatedData = salaSchema.parse(formData);
      
      const sala = {
        ...validatedData,
        poltronas: criarMatrizPoltronas(validatedData.capacidade)
      };
      
      await createSala(sala);
      alert('Sala cadastrada com sucesso!');
      navigate('/salas');
    } catch (error: any) {
      if (error.errors) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err: any) => {
          newErrors[err.path[0]] = err.message;
        });
        setErrors(newErrors);
      } else {
        console.error('Erro ao cadastrar sala:', error);
        alert('Erro ao cadastrar sala');
      }
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h3 className="mb-0">
              <i className="bi bi-door-open me-2"></i>
              Cadastrar Sala
            </h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="numero" className="form-label">Número da Sala *</label>
                <input
                  type="number"
                  className={`form-control ${errors.numero ? 'is-invalid' : ''}`}
                  id="numero"
                  name="numero"
                  value={formData.numero || ''}
                  onChange={handleChange}
                />
                {errors.numero && <div className="invalid-feedback">{errors.numero}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="capacidade" className="form-label">Capacidade *</label>
                <input
                  type="number"
                  className={`form-control ${errors.capacidade ? 'is-invalid' : ''}`}
                  id="capacidade"
                  name="capacidade"
                  value={formData.capacidade || ''}
                  onChange={handleChange}
                />
                {errors.capacidade && <div className="invalid-feedback">{errors.capacidade}</div>}
                <div className="form-text">Número máximo de pessoas</div>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">
                  <i className="bi bi-check-circle me-2"></i>
                  Cadastrar
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate('/salas')}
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
