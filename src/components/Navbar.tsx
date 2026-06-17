import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-serif font-bold text-slate-800">
            <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Inkwell
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Home</Link>
            <Link to="/explore" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Explore</Link>
            {isAuthenticated && (
              <Link to="/create-post" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
                Write
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
                Admin
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-3">
                <Link to={`/profile/${user?.id}`} className="flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-600 transition-colors">
                  {user?.avatar ? (
                    <img src={user.avatar} className="w-7 h-7 rounded-full object-cover" alt="" />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span className="font-medium">{user?.name}</span>
                </Link>
                {isAdmin && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">Admin</span>}
                <button onClick={handleLogout} className="text-sm text-slate-400 hover:text-red-600 transition-colors">Sign out</button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2">Sign in</Link>
                <Link to="/register" className="text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors px-4 py-2 rounded-lg">Get started</Link>
              </div>
            )}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-slate-600" aria-label="Toggle menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 py-4 space-y-3">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block text-slate-600 font-medium">Home</Link>
            <Link to="/explore" onClick={() => setMobileOpen(false)} className="block text-slate-600 font-medium">Explore</Link>
            {isAuthenticated && (
              <Link to="/create-post" onClick={() => setMobileOpen(false)} className="block text-slate-600 font-medium">Write</Link>
            )}
            {isAdmin && (
              <Link to="/admin" onClick={() => setMobileOpen(false)} className="block text-slate-600 font-medium">Admin Panel</Link>
            )}
            {isAuthenticated ? (
              <>
                <p className="text-sm text-slate-500 pt-1">Signed in as <span className="font-medium">{user?.name}</span></p>
                <button onClick={handleLogout} className="text-sm text-red-600 font-medium">Sign out</button>
              </>
            ) : (
              <div className="flex gap-2 pt-2">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 text-center text-sm font-medium text-indigo-600 border border-indigo-600 rounded-lg py-2">Sign in</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1 text-center text-sm font-medium text-white bg-indigo-600 rounded-lg py-2">Get started</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
