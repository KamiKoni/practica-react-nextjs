"use client";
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
