import SmartCounter from '@/exercises/SmartCounter';
import RegisterForm from '@/exercises/RegisterForm';
import UserSearch from '@/exercises/UserSearch';
import TodoApp from '@/exercises/TodoApp';
import UserList from '@/exercises/UserList';
import Timer from '@/exercises/Timer';
import ShoppingCart from '@/exercises/ShoppingCart';
import ProductFilter from '@/exercises/ProductFilter';
import FocusInput from '@/exercises/FocusInput';
import TaskReducer from '@/exercises/TaskReducer';
import ThemeContextApp from '@/exercises/ThemeContextApp';
import AuthContextApp from '@/exercises/AuthContextApp';
import ContactForm from '@/exercises/ContactForm';
import PostList from '@/exercises/PostList';
import UserDashboard from '@/exercises/UserDashboard';

export default function Home() {
  return (
    <div className="min-h-screen p-8 bg-gray-50 text-gray-900">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">React Hooks Exercises</h1>
        <div className="flex flex-col gap-8">
          <SmartCounter />
          <RegisterForm />
          <UserSearch />
          <TodoApp />
          <UserList />
          <Timer />
          <ShoppingCart />
          <ProductFilter />
          <FocusInput />
          <TaskReducer />
          <ThemeContextApp />
          <AuthContextApp />
          <ContactForm />
          <PostList />
          <UserDashboard />
        </div>
      </div>
    </div>
  );
}
