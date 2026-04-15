import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { SnackCombo } from '../../types';
import { createSnackCombo, deleteSnackCombo, getSnackCombos, updateSnackCombo } from '../../services/api';

export default function SnackCombosPage() {
  const [combos, setCombos] = useState<SnackCombo[]>([]);
  const [formData, setFormData] = useState({ name: '', description: '', price: 0 });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    const data = await getSnackCombos();
    setCombos(data);
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar combos.'));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      if (editingId) {
        await updateSnackCombo(editingId, formData);
      } else {
        await createSnackCombo(formData);
      }
      setFormData({ name: '', description: '', price: 0 });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar combo.');
    }
  };

  const handleEdit = (combo: SnackCombo) => {
    setEditingId(combo.id);
    setFormData({
      name: combo.name,
      description: combo.description,
      price: combo.price,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', price: 0 });
    setError('');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Excluir combo?')) return;
    try {
      await deleteSnackCombo(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir combo.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Snack Combos</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form className="row g-2 mb-3 align-items-end" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <label className="form-label mb-1">Nome do combo</label>
          <input className="form-control" placeholder="Nome" value={formData.name} onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))} required />
        </div>
        <div className="col-md-4">
          <label className="form-label mb-1">Descricao</label>
          <input className="form-control" placeholder="Descricao" value={formData.description} onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))} required />
        </div>
        <div className="col-md-2">
          <label className="form-label mb-1">Preco</label>
          <input className="form-control" type="number" step="0.01" min={0.01} value={formData.price} onChange={(e) => setFormData((prev) => ({ ...prev, price: Number(e.target.value) }))} required />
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
      {editingId && <div className="alert alert-info py-2">Editando combo #{editingId}</div>}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Descricao</th>
            <th>Preco</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {combos.map((combo) => (
            <tr key={combo.id}>
              <td>{combo.name}</td>
              <td>{combo.description}</td>
              <td>R$ {combo.price.toFixed(2)}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(combo)} type="button">Editar</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(combo.id)} type="button">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
