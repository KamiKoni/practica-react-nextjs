import fs from 'fs';
import path from 'path';

const basePath = path.join(process.cwd(), 'src');

const dirs = [
  'exercises/ContextAPI/context',
  'exercises/ContextAPI/hooks',
  'exercises/ContextAPI/components',
  'app/context-exercise'
];

dirs.forEach(dir => {
  const p = path.join(basePath, dir);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
});

const files = {
  'exercises/ContextAPI/context/UserContext.tsx': `"use client";
import { createContext, useState, useEffect, ReactNode } from 'react';

interface User {
  name: string;
  email: string;
  role: string;
}

interface UserContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('authenticatedUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error(e);
      localStorage.removeItem('authenticatedUser');
    }
  }, []);

  const login = (userData: User) => {
    setIsLoading(true);
    setError(null);
    
    setTimeout(() => {
      if (!userData.email || !userData.email.includes('@')) {
        setError('El email es obligatorio y debe contener @.');
        setIsLoading(false);
        return;
      }
      if (!userData.name) {
        setError('El nombre es obligatorio.');
        setIsLoading(false);
        return;
      }

      setUser(userData);
      localStorage.setItem('authenticatedUser', JSON.stringify(userData));
      setIsLoading(false);
    }, 1000);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authenticatedUser');
  };

  const isAuthenticated = !!user;

  return (
    <UserContext.Provider value={{ user, login, logout, isAuthenticated, isLoading, error }}>
      {children}
    </UserContext.Provider>
  );
}
`,
  'exercises/ContextAPI/hooks/useUser.ts': `"use client";
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser debe usarse dentro de un UserProvider');
  }
  return context;
}
`,
  'exercises/ContextAPI/components/Navbar.tsx': `"use client";
import { useUser } from '../hooks/useUser';
import LogoutButton from './LogoutButton';

export default function Navbar() {
  const { user, isAuthenticated, isLoading } = useUser();

  return (
    <nav className="p-4 bg-gray-800 text-white flex justify-between items-center rounded-t-md">
      <h2 className="text-xl font-bold">App Next.js Context</h2>
      <div>
        {isLoading ? (
          <span>Iniciando sesión...</span>
        ) : isAuthenticated ? (
          <div className="flex gap-4 items-center">
            <span>Bienvenido, {user?.name}</span>
            <LogoutButton />
          </div>
        ) : (
          <span>No has iniciado sesión</span>
        )}
      </div>
    </nav>
  );
}
`,
  'exercises/ContextAPI/components/LoginButton.tsx': `"use client";
import { useState } from 'react';
import { useUser } from '../hooks/useUser';

export default function LoginButton() {
  const { login, isLoading, error } = useUser();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('student');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login({ name, email, role });
  };

  return (
    <div className="p-4 border rounded-md my-4 bg-white shadow-sm text-gray-800">
      <h3 className="text-lg font-bold mb-3">Iniciar Sesión</h3>
      <form onSubmit={handleLogin} className="flex flex-col gap-3 max-w-sm">
        <input 
          type="text" 
          placeholder="Nombre" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          className="border p-2 rounded"
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          className="border p-2 rounded"
        />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="border p-2 rounded">
          <option value="admin">Administrador</option>
          <option value="student">Estudiante</option>
          <option value="guest">Invitado</option>
        </select>
        <button type="submit" disabled={isLoading} className="bg-blue-600 text-white p-2 rounded disabled:opacity-50">
          {isLoading ? 'Cargando...' : 'Entrar'}
        </button>
      </form>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}
`,
  'exercises/ContextAPI/components/LogoutButton.tsx': `"use client";
import { useUser } from '../hooks/useUser';

export default function LogoutButton() {
  const { logout } = useUser();
  return (
    <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
      Cerrar Sesión
    </button>
  );
}
`,
  'exercises/ContextAPI/components/UserProfile.tsx': `"use client";
import { useUser } from '../hooks/useUser';

export default function UserProfile() {
  const { user, isAuthenticated } = useUser();

  if (!isAuthenticated || !user) {
    return <p className="text-gray-500 italic mb-4">Inicia sesión para ver tu perfil.</p>;
  }

  return (
    <div className="p-4 border rounded-md my-4 bg-gray-50 text-gray-800">
      <h2 className="text-lg font-bold border-b pb-2 mb-3">Perfil de Usuario</h2>
      <p><strong>Nombre:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Rol:</strong> {user.role}</p>
    </div>
  );
}
`,
  'exercises/ContextAPI/components/RoleContent.tsx': `"use client";
import { useUser } from '../hooks/useUser';

export default function RoleContent() {
  const { user, isAuthenticated } = useUser();

  if (!isAuthenticated || !user) return null;

  switch (user.role) {
    case 'admin':
      return <div className="bg-yellow-300 text-yellow-900 p-4 rounded-md my-2 font-bold">Panel de administración</div>;
    case 'student':
      return <div className="bg-green-600 text-white p-4 rounded-md my-2 font-bold">Panel del estudiante</div>;
    case 'guest':
      return <div className="bg-gray-500 text-white p-4 rounded-md my-2 font-bold">Vista de invitado</div>;
    default:
      return null;
  }
}
`,
  'exercises/ContextAPI/components/ProtectedView.tsx': `"use client";
import { useUser } from '../hooks/useUser';

export default function ProtectedView({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useUser();

  if (!isAuthenticated) {
    return (
      <div className="border border-red-300 bg-red-50 text-red-700 p-4 rounded-md my-4">
        Debes iniciar sesión para ver este contenido protegido
      </div>
    );
  }

  return (
    <div className="border border-green-300 bg-green-50 p-4 rounded-md my-4 text-green-900">
      {children}
    </div>
  );
}
`,
  'app/context-exercise/layout.tsx': `import { UserProvider } from '@/exercises/ContextAPI/context/UserContext';

export default function ContextExerciseLayout({ children }: { children: React.ReactNode }) {
  return <UserProvider>{children}</UserProvider>;
}
`,
  'app/context-exercise/page.tsx': `"use client";
import { useUser } from '@/exercises/ContextAPI/hooks/useUser';
import Navbar from '@/exercises/ContextAPI/components/Navbar';
import LoginButton from '@/exercises/ContextAPI/components/LoginButton';
import UserProfile from '@/exercises/ContextAPI/components/UserProfile';
import ProtectedView from '@/exercises/ContextAPI/components/ProtectedView';
import RoleContent from '@/exercises/ContextAPI/components/RoleContent';

export default function ContextExercisePage() {
  const { isAuthenticated } = useUser();

  return (
    <main className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-white shadow-xl rounded-md">
        <Navbar />
        <div className="p-6">
          {!isAuthenticated && <LoginButton />}
          <UserProfile />
          
          <ProtectedView>
            <h3 className="font-bold mb-2">Contenido privado</h3>
            <p>Esta sección solo es visible si estás logueado.</p>
          </ProtectedView>
          
          <RoleContent />
        </div>
      </div>
    </main>
  );
}
`
};

for (const [file, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(basePath, file), content);
}
console.log('Context API exercise migrated to next-practica-react successfully.');
