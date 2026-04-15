import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Session, Ticket, TicketType } from '../../types';
import {
  createTicket,
  deleteTicket,
  getSessions,
  getStoredRole,
  getStoredUser,
  getTickets,
  payTicket,
} from '../../services/api';

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [sessionId, setSessionId] = useState(0);
  const [type, setType] = useState<TicketType>('FULL');
  const [error, setError] = useState('');
  const [processingTicketId, setProcessingTicketId] = useState<number | null>(null);

  const role = getStoredRole();
  const currentUser = getStoredUser();
  const isAdmin = role === 'ADMIN';

  const load = async () => {
    const [ticketsData, sessionsData] = await Promise.all([getTickets(), getSessions()]);
    setTickets(ticketsData);
    setSessions(sessionsData);
  };

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar tickets.'));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      await createTicket({ sessionId, type });
      setSessionId(0);
      setType('FULL');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar ticket.');
    }
  };

  const handlePay = async (id: number) => {
    setError('');
    setProcessingTicketId(id);
    try {
      await payTicket(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao confirmar pagamento.');
    } finally {
      setProcessingTicketId(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Excluir ticket?')) return;
    try {
      await deleteTicket(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir ticket.');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h2 className="mb-0">{isAdmin ? 'Ingressos da Plataforma' : 'Meus Ingressos'}</h2>
        <span className={`badge ${isAdmin ? 'text-bg-danger' : 'text-bg-primary'} px-3 py-2`}>
          {isAdmin ? 'Area Admin' : `Comprador: ${currentUser?.name ?? 'Usuario'}`}
        </span>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Comprar Novo Ingresso</h5>
          <form className="row g-2" onSubmit={handleSubmit}>
            <div className="col-md-5">
              <select className="form-select" value={sessionId || ''} onChange={(e) => setSessionId(Number(e.target.value))} required>
                <option value="">Sessao</option>
                {sessions.map((session) => (
                  <option key={session.id} value={session.id}>
                    #{session.id} - {session.movie?.title ?? session.movieId}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select" value={type} onChange={(e) => setType(e.target.value as TicketType)}>
                <option value="FULL">Inteira</option>
                <option value="HALF">Meia</option>
              </select>
            </div>
            <div className="col-md-2">
              <button className="btn btn-warning w-100" type="submit">Comprar</button>
            </div>
          </form>
        </div>
      </div>

      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>ID</th>
            <th>Sessao</th>
            <th>Tipo</th>
            <th>Comprador</th>
            <th>Valor</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>{ticket.id}</td>
              <td>
                #{ticket.sessionId}
                <div className="small text-muted">{ticket.session?.movie?.title ?? 'Filme indisponivel'}</div>
              </td>
              <td>{ticket.type === 'FULL' ? 'Inteira' : 'Meia'}</td>
              <td>{ticket.buyer?.name ?? ticket.buyerId}</td>
              <td>R$ {ticket.paidValue.toFixed(2)}</td>
              <td>
                {ticket.isPaid ? (
                  <span className="badge text-bg-success">Pago</span>
                ) : (
                  <span className="badge text-bg-secondary">Nao pago</span>
                )}
              </td>
              <td className="text-end">
                {!ticket.isPaid && !isAdmin && ticket.buyerId === currentUser?.id && (
                  <button
                    className="btn btn-sm btn-success me-2"
                    onClick={() => handlePay(ticket.id)}
                    disabled={processingTicketId === ticket.id}
                  >
                    {processingTicketId === ticket.id ? 'Pagando...' : 'Pagar'}
                  </button>
                )}

                {isAdmin && (
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(ticket.id)}>Excluir</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
