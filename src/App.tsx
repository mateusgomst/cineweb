import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import Layout from './components/Layout';
import { getStoredRole, getStoredToken } from './services/api';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import RegisterAdminPage from './pages/Auth/RegisterAdminPage';
import GenresPage from './pages/Genres/GenresPage';
import MoviesPage from './pages/Movies/MoviesPage';
import RoomsPage from './pages/Rooms/RoomsPage';
import SessionsPage from './pages/Sessions/SessionsPage';
import TicketsPage from './pages/Tickets/TicketsPage';
import SnackCombosPage from './pages/SnackCombos/SnackCombosPage';
import OrdersPage from './pages/Orders/OrdersPage';
import ProfilesPage from './pages/Profiles/ProfilesPage';
import UsersPage from './pages/Users/UsersPage';
import AddressesPage from './pages/Addresses/AddressesPage';

function ProtectedRoute({ children }: { children: ReactNode }) {
  if (!getStoredToken()) {
    return <Navigate to="/auth/login" replace />;
  }
  return children;
}

function AdminRoute({ children }: { children: ReactNode }) {
  if (getStoredRole() !== 'ADMIN') {
    return <Navigate to="/tickets" replace />;
  }

  return children;
}

function GuestRoute({ children }: { children: ReactNode }) {
  if (getStoredToken()) {
    return <Navigate to={getStoredRole() === 'ADMIN' ? '/movies' : '/tickets'} replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
        <Route path="/auth/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />

        <Route
          path="/"
          element={(
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          )}
        >
          <Route index element={<Navigate to={getStoredRole() === 'ADMIN' ? '/movies' : '/tickets'} replace />} />
          <Route path="genres" element={<AdminRoute><GenresPage /></AdminRoute>} />
          <Route path="movies" element={<AdminRoute><MoviesPage /></AdminRoute>} />
          <Route path="rooms" element={<AdminRoute><RoomsPage /></AdminRoute>} />
          <Route path="sessions" element={<AdminRoute><SessionsPage /></AdminRoute>} />
          <Route path="tickets" element={<TicketsPage />} />
          <Route path="snack-combos" element={<AdminRoute><SnackCombosPage /></AdminRoute>} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="profiles" element={<AdminRoute><ProfilesPage /></AdminRoute>} />
          <Route path="users" element={<AdminRoute><UsersPage /></AdminRoute>} />
          <Route path="users/register-admin" element={<AdminRoute><RegisterAdminPage /></AdminRoute>} />
          <Route path="addresses" element={<AddressesPage />} />

          <Route path="filmes" element={<Navigate to={getStoredRole() === 'ADMIN' ? '/movies' : '/tickets'} replace />} />
          <Route path="salas" element={<Navigate to={getStoredRole() === 'ADMIN' ? '/rooms' : '/tickets'} replace />} />
          <Route path="sessoes" element={<Navigate to={getStoredRole() === 'ADMIN' ? '/sessions' : '/tickets'} replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
