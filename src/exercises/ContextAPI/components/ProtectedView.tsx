"use client";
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
