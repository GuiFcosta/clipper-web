import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';

// 1. Definir como é o nosso Utilizador (com base no que metemos no Token na API)
export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  barberShopId?: string;
}

// 2. Definir o que o nosso Contexto vai disponibilizar à App
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3. O "Provedor" que vai envolver a nossa aplicação
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Quando a app arranca, verifica se já há um token no localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decodedToken: any = jwtDecode(token);
        // Mapear os claims do JWT para o nosso objeto User
        setUser({
          id: decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],
          email: decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'],
          name: decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'],
          role: decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'],
          barberShopId: decodedToken['BarberShopId']
        });
      } catch (error) {
        console.error('Token inválido');
        localStorage.removeItem('token');
      }
    }
  }, []);

  const login = (token: string) => {
    localStorage.setItem('token', token);
    const decodedToken: any = jwtDecode(token);
    setUser({
      id: decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],
      email: decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'],
      name: decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'],
      role: decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'],
      barberShopId: decodedToken['BarberShopId']
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 4. Hook personalizado para usar o Contexto facilmente noutros ficheiros
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};