import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Users, PlusCircle } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-panel" style={{ margin: '20px', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <h2 className="text-gradient" style={{ margin: 0 }}>HR Analytics AI</h2>
      </Link>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        {user ? (
          <>
            <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={18} /> Dashboard
            </Link>
            <Link to="/add-employee" style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PlusCircle size={18} /> Add Employee
            </Link>
            <span style={{ color: 'var(--text-secondary)' }}>|</span>
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="glass-button" style={{ padding: '8px 16px', fontSize: '14px' }}>
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="glass-button" style={{ padding: '8px 16px', fontSize: '14px' }}>Login</Link>
            <Link to="/signup" className="glass-button" style={{ background: 'transparent', border: '1px solid var(--accent-color)', padding: '8px 16px', fontSize: '14px' }}>Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
