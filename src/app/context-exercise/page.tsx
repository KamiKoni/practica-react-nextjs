"use client";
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
