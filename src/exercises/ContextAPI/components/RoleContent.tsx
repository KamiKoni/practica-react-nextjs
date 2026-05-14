"use client";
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
