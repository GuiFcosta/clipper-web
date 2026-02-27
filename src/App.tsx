import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRouteProps'; // O que criámos na mensagem anterior
// Exemplo de páginas:
import Login from './pages/Login';
// import BarberDashboard from './pages/BarberDashboard';

// Componentes falsos temporários para não dar erro
//const Login = () => <div className="p-8 text-center">Página de Login</div>;
const BarberDashboard = () => <div className="p-8 text-center">Página do Dashboard</div>;

function App() {
  return (
    // 1. O AuthProvider envolve tudo!
    <AuthProvider>
      <BrowserRouter>
        {/* 2. O Navbar fica fora do Routes para aparecer em todas as páginas */}
        <Navbar /> 
        
        {/* 3. O conteúdo principal da página */}
        <main className="container mx-auto pt-8">
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <BarberDashboard />
                </ProtectedRoute>
              } 
            />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;