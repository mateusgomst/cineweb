import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Genero } from '../../types';
import { filmeSchema } from '../../schemas/validation';
import type { FilmeFormData } from '../../schemas/validation';
import { createFilme } from '../../services/api';

export default function FormFilme() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<FilmeFormData>({
    titulo: '',
    sinopse: '',
    classificacao: '',
    duracao: 0,
    elenco: '',
    genero: Genero.ACAO,
    dataInicialExibicao: '',
    dataFinalExibicao: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'duracao' ? Number(value) : value
    }));
    // Limpar erro do campo ao editar
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      console.log('Dados do formulário:', formData);
      
      // Validar com Zod
      const validatedData = filmeSchema.parse(formData);
      console.log('Dados validados:', validatedData);
      
      // Criar filme com tipo correto
      const filmeData = {
        ...validatedData,
        genero: validatedData.genero as Genero
      };
      
      await createFilme(filmeData);
      alert('Filme cadastrado com sucesso!');
      navigate('/filmes');
    } catch (error: any) {
      console.error('Erro completo:', error);
      
      if (error.errors) {
        // Erros de validação Zod
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err: any) => {
          console.log('Erro Zod:', err);
          newErrors[err.path[0]] = err.message;
        });
        setErrors(newErrors);
      } else {
        alert('Erro ao cadastrar filme: ' + (error.message || 'Erro desconhecido'));
      }
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h3 className="mb-0">
              <i className="bi bi-film me-2"></i>
              Cadastrar Filme
            </h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="titulo" className="form-label">Título *</label>
                <input
                  type="text"
                  className={`form-control ${errors.titulo ? 'is-invalid' : ''}`}
                  id="titulo"
                  name="titulo"
                  value={formData.titulo}
                  onChange={handleChange}
                />
                {errors.titulo && <div className="invalid-feedback">{errors.titulo}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="sinopse" className="form-label">Sinopse *</label>
                <textarea
                  className={`form-control ${errors.sinopse ? 'is-invalid' : ''}`}
                  id="sinopse"
                  name="sinopse"
                  rows={4}
                  value={formData.sinopse}
                  onChange={handleChange}
                />
                {errors.sinopse && <div className="invalid-feedback">{errors.sinopse}</div>}
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="classificacao" className="form-label">Classificação *</label>
                  <select
                    className={`form-select ${errors.classificacao ? 'is-invalid' : ''}`}
                    id="classificacao"
                    name="classificacao"
                    value={formData.classificacao}
                    onChange={handleChange}
                  >
                    <option value="">Selecione...</option>
                    <option value="Livre">Livre</option>
                    <option value="10">10 anos</option>
                    <option value="12">12 anos</option>
                    <option value="14">14 anos</option>
                    <option value="16">16 anos</option>
                    <option value="18">18 anos</option>
                  </select>
                  {errors.classificacao && <div className="invalid-feedback">{errors.classificacao}</div>}
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="duracao" className="form-label">Duração (minutos) *</label>
                  <input
                    type="number"
                    className={`form-control ${errors.duracao ? 'is-invalid' : ''}`}
                    id="duracao"
                    name="duracao"
                    value={formData.duracao || ''}
                    onChange={handleChange}
                  />
                  {errors.duracao && <div className="invalid-feedback">{errors.duracao}</div>}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="genero" className="form-label">Gênero *</label>
                <select
                  className={`form-select ${errors.genero ? 'is-invalid' : ''}`}
                  id="genero"
                  name="genero"
                  value={formData.genero}
                  onChange={handleChange}
                >
                  {Object.values(Genero).map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                {errors.genero && <div className="invalid-feedback">{errors.genero}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="elenco" className="form-label">Elenco *</label>
                <input
                  type="text"
                  className={`form-control ${errors.elenco ? 'is-invalid' : ''}`}
                  id="elenco"
                  name="elenco"
                  value={formData.elenco}
                  onChange={handleChange}
                  placeholder="Ex: Ator 1, Ator 2, Ator 3"
                />
                {errors.elenco && <div className="invalid-feedback">{errors.elenco}</div>}
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="dataInicialExibicao" className="form-label">Data Inicial *</label>
                  <input
                    type="date"
                    className={`form-control ${errors.dataInicialExibicao ? 'is-invalid' : ''}`}
                    id="dataInicialExibicao"
                    name="dataInicialExibicao"
                    value={formData.dataInicialExibicao}
                    onChange={handleChange}
                  />
                  {errors.dataInicialExibicao && <div className="invalid-feedback">{errors.dataInicialExibicao}</div>}
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="dataFinalExibicao" className="form-label">Data Final *</label>
                  <input
                    type="date"
                    className={`form-control ${errors.dataFinalExibicao ? 'is-invalid' : ''}`}
                    id="dataFinalExibicao"
                    name="dataFinalExibicao"
                    value={formData.dataFinalExibicao}
                    onChange={handleChange}
                  />
                  {errors.dataFinalExibicao && <div className="invalid-feedback">{errors.dataFinalExibicao}</div>}
                </div>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">
                  <i className="bi bi-check-circle me-2"></i>
                  Cadastrar
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate('/filmes')}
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
