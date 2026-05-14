"use client";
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
