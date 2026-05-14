"use client";
import { useUser } from '../hooks/useUser';

export default function LogoutButton() {
  const { logout } = useUser();
  return (
    <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
      Cerrar Sesión
    </button>
  );
}
