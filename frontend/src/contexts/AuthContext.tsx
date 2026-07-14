import { createContext, useState, ReactNode, useEffect } from 'react';
import bcrypt from 'bcryptjs';

export type UserRole = 'guest' | 'buyer' | 'producer' | 'admin';

export interface User {
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
}

export interface AuthContextType {
  user: User | null;
  role: UserRole;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  registerUser: (email: string, password: string, name: string, role: UserRole) => void;
  sendRecoveryCode: (email: string) => string;
  verifyCode: (inputCode: string) => boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [recoveryCode, setRecoveryCode] = useState<string | null>(null);

  // --- IMPLEMENTACIÓN: Base de datos local simulada ---
  // COMENTARIO PARA BACKEND: Esta estructura será reemplazada por una tabla en SQL/NoSQL
  const [usersDb, setUsersDb] = useState<Record<string, { hash: string, name: string, role: UserRole }>>({});

  // --- IMPLEMENTACIÓN: Registro con encriptación (bcrypt) ---
  const registerUser = (email: string, password: string, name: string, role: UserRole) => {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);
    setUsersDb(prev => ({ ...prev, [email]: { hash, name, role } }));
  };

  // Ejecución del registro inicial (Semilla) ---
  useEffect(() => {
    registerUser('admin@agronova.com', 'admin123', 'Administrador Principal', 'admin');
    registerUser('productor@agronova.com', 'prod123', 'Erik Smit Ventura Hernández', 'producer');
    registerUser('carlos@agronova.pe', 'password123', 'Usuario AgroNova', 'buyer');
  }, []);

  // --- IMPLEMENTACIÓN: Login con verificación de hash ---
  const login = (email: string, password: string) => {
    const userData = usersDb[email];
    
    // COMENTARIO PARA BACKEND: Aquí es donde se valida el hash contra la DB
    if (userData && bcrypt.compareSync(password, userData.hash)) {
      setUser({ 
        name: userData.name, 
        email, 
        role: userData.role, 
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' 
      });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const sendRecoveryCode = (email: string) => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setRecoveryCode(code);
    console.log(`[Simulación] Enviando código ${code} a ${email}`);
    return code; 
  };

  const verifyCode = (inputCode: string) => {
    return inputCode === recoveryCode;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      role: user?.role || 'guest', 
      login, 
      logout, 
      registerUser,
      sendRecoveryCode, 
      verifyCode 
    }}>
      {children}
    </AuthContext.Provider>
  );
}