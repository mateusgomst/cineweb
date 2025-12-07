import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ListaFilmes from './pages/Filmes/ListaFilmes';
import FormFilme from './pages/Filmes/FormFilme';
import ListaSalas from './pages/Salas/ListaSalas';
import FormSala from './pages/Salas/FormSala';
import ListaSessoes from './pages/Sessoes/ListaSessoes';
import FormSessao from './pages/Sessoes/FormSessao';
import VendaIngresso from './pages/Sessoes/VendaIngresso';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/filmes" replace />} />

          {/* Rotas de Filmes */}
          <Route path="filmes" element={<ListaFilmes />} />
          <Route path="filmes/novo" element={<FormFilme />} />

          {/* Rotas de Salas */}
          <Route path="salas" element={<ListaSalas />} />
          <Route path="salas/nova" element={<FormSala />} />

          {/* Rotas de Sessões */}
          <Route path="sessoes" element={<ListaSessoes />} />
          <Route path="sessoes/nova" element={<FormSessao />} />
          <Route path="sessoes/:id/venda" element={<VendaIngresso />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
