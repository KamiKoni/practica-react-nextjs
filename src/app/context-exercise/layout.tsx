import { UserProvider } from '@/exercises/ContextAPI/context/UserContext';

export default function ContextExerciseLayout({ children }: { children: React.ReactNode }) {
  return <UserProvider>{children}</UserProvider>;
}
