import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as apiLogin } from '../services/authService'; // A chamada à API que criámos
import { useAuth } from '../contexts/AuthContext'; // 👇 O nosso Contexto!

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // 1. Puxamos a função 'login' do Contexto e o 'navigate' do Router
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); // Limpa erros antigos
    
    try {
      // 2. Chama a tua API .NET
      const result = await apiLogin({ email, password });
      
      if (result.isSuccess && result.token) {
        
        // 👇 3. A MAGIA ACONTECE AQUI 👇
        // Isto guarda no localStorage E atualiza o Contexto global. 
        // O Navbar vai reagir a isto instantaneamente!
        login(result.token);
        
        // 4. Redireciona o utilizador automaticamente para o dashboard
        navigate('/dashboard'); 
        
      } else {
        setError(result.message || 'Erro ao fazer login.');
      }
    } catch (err) {
      setError('Erro ao contactar a API. Verifica se está a correr e o CORS está configurado.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Entrar na Conta</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input 
            type="email" 
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input 
            type="password" 
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
          />
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition font-medium"
        >
          Entrar
        </button>
      </form>
      
      {/* Mostra mensagem de erro se houver */}
      {error && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md text-sm text-center">
          {error}
        </div>
      )}
    </div>
  );
}