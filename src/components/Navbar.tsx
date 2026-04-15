import { NavLink, useNavigate } from 'react-router-dom';
import { clearStoredToken, getStoredRole, getStoredToken } from '../services/api';

export default function Navbar() {
  const navigate = useNavigate();
  const isAuthenticated = Boolean(getStoredToken());
  const role = getStoredRole();
  const isAdmin = role === 'ADMIN';

  const handleLogout = () => {
    clearStoredToken();
    navigate('/auth/login');
  };

  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `nav-link ${isActive ? 'active fw-semibold' : ''}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">
          <i className="bi bi-camera-reels me-2"></i>
          CineWeb
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            {isAdmin && (
              <>
                <li className="nav-item">
                  <NavLink className={linkClassName} to="/genres">
                    Generos
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClassName} to="/movies">
                    <i className="bi bi-film me-1"></i>
                    Movies
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClassName} to="/rooms">
                    <i className="bi bi-door-open me-1"></i>
                    Rooms
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClassName} to="/sessions">
                    <i className="bi bi-calendar-event me-1"></i>
                    Sessions
                  </NavLink>
                </li>
              </>
            )}
            <li className="nav-item">
              <NavLink className={linkClassName} to="/tickets">Tickets</NavLink>
            </li>
            {isAdmin && (
              <li className="nav-item">
                <NavLink className={linkClassName} to="/snack-combos">Combos</NavLink>
              </li>
            )}
            <li className="nav-item">
              <NavLink className={linkClassName} to="/orders">Orders</NavLink>
            </li>
            {isAdmin && (
              <>
                <li className="nav-item">
                  <NavLink className={linkClassName} to="/profiles">Profiles</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClassName} to="/users">Users</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClassName} to="/users/register-admin">Novo Admin</NavLink>
                </li>
              </>
            )}
            <li className="nav-item">
              <NavLink className={linkClassName} to="/addresses">Addresses</NavLink>
            </li>
          </ul>

          <ul className="navbar-nav ms-auto">
            {isAuthenticated ? (
              <li className="nav-item">
                <span className="badge text-bg-secondary me-2 mt-1">{role ?? 'USER'}</span>
                <button type="button" className="btn btn-sm btn-outline-light" onClick={handleLogout}>
                  Sair
                </button>
              </li>
            ) : (
              <li className="nav-item">
                <NavLink className={linkClassName} to="/auth/login">
                  Login
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
