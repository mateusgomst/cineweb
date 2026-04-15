import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Order, OrderItemType, SnackCombo, Ticket } from '../../types';
import { createOrder, deleteOrder, getOrders, getSnackCombos, getTickets } from '../../services/api';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [combos, setCombos] = useState<SnackCombo[]>([]);
  const [itemType, setItemType] = useState<OrderItemType>('TICKET');
  const [referenceId, setReferenceId] = useState(0);
  const [error, setError] = useState('');

  const load = async () => {
    const [ordersData, ticketsData, combosData] = await Promise.all([getOrders(), getTickets(), getSnackCombos()]);
    setOrders(ordersData);
    setTickets(ticketsData);
    setCombos(combosData);
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar orders.'));
  }, []);

  const options = itemType === 'TICKET' ? tickets.map((ticket) => ({ id: ticket.id, label: `Ticket #${ticket.id}` })) : combos.map((combo) => ({ id: combo.id, label: `${combo.name} (#${combo.id})` }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      await createOrder({ items: [{ type: itemType, referenceId }] });
      setReferenceId(0);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar order.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Excluir order?')) return;
    try {
      await deleteOrder(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir order.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Orders</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form className="row g-2 mb-3" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <select className="form-select" value={itemType} onChange={(e) => { setItemType(e.target.value as OrderItemType); setReferenceId(0); }}>
            <option value="TICKET">TICKET</option>
            <option value="COMBO">COMBO</option>
          </select>
        </div>
        <div className="col-md-4">
          <select className="form-select" value={referenceId || ''} onChange={(e) => setReferenceId(Number(e.target.value))} required>
            <option value="">Referencia</option>
            {options.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100" type="submit">Criar</button>
        </div>
      </form>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Data</th>
            <th>Total</th>
            <th>Itens</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{new Date(order.dateTime).toLocaleString('pt-BR')}</td>
              <td>R$ {order.totalValue.toFixed(2)}</td>
              <td>{order.items.map((item) => `${item.type}:${item.referenceId}`).join(', ')}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(order.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
