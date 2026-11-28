import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/signin');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">My Portfolio</div>
      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <Link to="/projects">Projects</Link>
            <Link to="/education">Education</Link>
            <Link to="/contacts">Contacts</Link>
            <span className="role-badge">
              {user.name} ({user.role.toUpperCase()})
            </span>
            <button onClick={handleSignOut} className="btn-secondary">Sign Out</button>
          </>
        ) : (
          <>
            <Link to="/signin">Sign In</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
