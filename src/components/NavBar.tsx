import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // Redireciona para o login após sair
  };

  return (
    <nav className="bg-gray-900 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logótipo / Nome da App */}
        <Link to="/" className="text-2xl font-bold tracking-wider text-blue-400">
          Clipper
        </Link>

        {/* Links de Navegação */}
        <div className="flex items-center space-x-6">
          {isAuthenticated ? (
            <>
              {/* O que mostrar se estiver logado */}
              <span className="text-gray-300 text-sm">
                Olá, {user?.name} ({user?.role})
              </span>
              
              <Link to="/dashboard" className="hover:text-blue-400 transition">
                Dashboard
              </Link>
              
              <button 
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md transition"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              {/* O que mostrar se NÃO estiver logado */}
              <Link to="/login" className="hover:text-blue-400 transition">
                Entrar
              </Link>
              <Link 
                to="/register" 
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition"
              >
                Registar
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}