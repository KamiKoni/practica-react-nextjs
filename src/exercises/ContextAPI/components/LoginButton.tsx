"use client";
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
