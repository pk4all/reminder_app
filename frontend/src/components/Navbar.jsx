import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../features/auth/authSlice.js';

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        Reminder App
      </Link>
      {user && (
        <div className="nav-actions">
          <span className="welcome">Hi, {user.name}</span>
          <button onClick={onLogout} className="btn btn-outline">
            Logout
          </button>
        </div>
      )}
    </header>
  );
}
