import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="app-shell min-vh-100">
      <div className="cinema-glow" aria-hidden="true" />
      <Navbar />
      <main className="container py-4 app-main">
        <Outlet />
      </main>
    </div>
  );
}
