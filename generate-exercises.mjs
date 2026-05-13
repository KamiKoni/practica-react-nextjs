import fs from 'fs';
import path from 'path';

const exercisesDir = path.join(process.cwd(), 'src', 'exercises');

if (!fs.existsSync(exercisesDir)) {
  fs.mkdirSync(exercisesDir, { recursive: true });
}

const files = {
  'SmartCounter.tsx': `"use client";
import { useState } from 'react';

export default function SmartCounter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => Math.max(0, prev - 1));
  const reset = () => setCount(0);

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">1. Smart Counter</h2>
      <div className="mb-4">
        <span className="text-2xl font-bold">{count}</span>
      </div>
      <div className="flex gap-2 mb-4">
        <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={increment}>Incrementar</button>
        <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600" onClick={decrement}>Disminuir</button>
        <button className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600" onClick={reset}>Reiniciar</button>
      </div>
      {count >= 10 && <p className="text-red-500 font-bold">Has llegado al límite recomendado</p>}
    </div>
  );
}
`,
  'RegisterForm.tsx': `"use client";
import { useState } from 'react';

export default function RegisterForm() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [submittedData, setSubmittedData] = useState<{name: string, email: string} | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isFormValid = 
    formData.name.trim() !== '' &&
    formData.email.includes('@') &&
    formData.password.length >= 8 &&
    formData.password === formData.confirmPassword;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      setSubmittedData({ name: formData.name, email: formData.email });
    }
  };

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">2. Register Form</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="name" type="text" placeholder="Nombre" value={formData.name} onChange={handleChange} className="border p-2 rounded" required />
        <input name="email" type="email" placeholder="Correo electrónico" value={formData.email} onChange={handleChange} className="border p-2 rounded" required />
        <input name="password" type="password" placeholder="Contraseña" value={formData.password} onChange={handleChange} className="border p-2 rounded" required />
        <input name="confirmPassword" type="password" placeholder="Confirmar contraseña" value={formData.confirmPassword} onChange={handleChange} className="border p-2 rounded" required />
        <button type="submit" disabled={!isFormValid} className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50 hover:bg-blue-600">Registrar</button>
      </form>
      {submittedData && (
        <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">
          <p>Registrado exitosamente:</p>
          <p>Nombre: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
        </div>
      )}
    </div>
  );
}
`,
  'UserSearch.tsx': `"use client";
import { useState, useEffect } from 'react';

const INITIAL_USERS = [
  { id: 1, name: "Ana", role: "Frontend" },
  { id: 2, name: "Carlos", role: "Backend" },
  { id: 3, name: "Beatriz", role: "Frontend" },
  { id: 4, name: "David", role: "DevOps" },
];

export default function UserSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [users, setUsers] = useState(INITIAL_USERS);

  useEffect(() => {
    const filtered = INITIAL_USERS.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      user.role.toLowerCase().includes(roleFilter.toLowerCase())
    );
    setUsers(filtered);
    document.title = \`\${filtered.length} usuarios encontrados\`;
    return () => { document.title = 'React App'; };
  }, [searchTerm, roleFilter]);

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">3. User Search</h2>
      <div className="flex gap-2 mb-4">
        <input type="text" placeholder="Buscar por nombre" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="border p-2 rounded" />
        <input type="text" placeholder="Buscar por rol" value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="border p-2 rounded" />
      </div>
      {users.length === 0 ? (
        <p className="text-gray-500">No hay resultados</p>
      ) : (
        <ul className="list-disc pl-5">
          {users.map(u => <li key={u.id}>{u.name} - {u.role}</li>)}
        </ul>
      )}
    </div>
  );
}
`,
  'TodoApp.tsx': `"use client";
import { useState, useEffect } from 'react';

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('todo-tasks');
    if (saved) {
      setTasks(JSON.parse(saved));
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('todo-tasks', JSON.stringify(tasks));
    }
  }, [tasks, mounted]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), title: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  if (!mounted) return null;

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">4. Todo App (con localStorage)</h2>
      <form onSubmit={addTask} className="flex gap-2 mb-4">
        <input type="text" value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Nueva tarea" className="border p-2 rounded flex-1" />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Agregar</button>
      </form>
      <div className="flex gap-2 mb-4">
        <button onClick={() => setFilter('all')} className={\`px-3 py-1 rounded \${filter==='all' ? 'bg-blue-500 text-white' : 'bg-gray-200'}\`}>Todas</button>
        <button onClick={() => setFilter('pending')} className={\`px-3 py-1 rounded \${filter==='pending' ? 'bg-blue-500 text-white' : 'bg-gray-200'}\`}>Pendientes</button>
        <button onClick={() => setFilter('completed')} className={\`px-3 py-1 rounded \${filter==='completed' ? 'bg-blue-500 text-white' : 'bg-gray-200'}\`}>Completadas</button>
      </div>
      <ul className="space-y-2">
        {filteredTasks.map(t => (
          <li key={t.id} className="flex items-center gap-2 border p-2 rounded">
            <input type="checkbox" checked={t.completed} onChange={() => toggleTask(t.id)} className="w-5 h-5" />
            <span className={\`flex-1 \${t.completed ? 'line-through text-gray-400' : ''}\`}>{t.title}</span>
            <button onClick={() => deleteTask(t.id)} className="bg-red-500 text-white px-2 py-1 rounded text-sm">X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
`,
  'UserList.tsx': `"use client";
import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  address: { city: string };
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error('Error en la petición');
        return res.json();
      })
      .then(data => {
        if (isMounted) {
          setUsers(data);
          setLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">5. User List (Fetch API)</h2>
      {loading && <p>Cargando usuarios...</p>}
      {error && <p className="text-red-500">Error al cargar usuarios: {error}</p>}
      {!loading && !error && (
        <ul className="list-disc pl-5">
          {users.map(u => (
            <li key={u.id}>{u.name} - {u.email} - {u.address.city}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
`,
  'Timer.tsx': `"use client";
import { useState, useEffect, useRef } from 'react';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">6. Timer</h2>
      <p className="text-2xl mb-4 font-mono">{seconds} s</p>
      <div className="flex gap-2">
        {!isRunning ? (
          <button onClick={() => setIsRunning(true)} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Iniciar</button>
        ) : (
          <button onClick={() => setIsRunning(false)} className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">Pausar</button>
        )}
        <button onClick={() => { setIsRunning(false); setSeconds(0); }} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Reiniciar</button>
      </div>
    </div>
  );
}
`,
  'ShoppingCart.tsx': `"use client";
import { useState, useMemo } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const INITIAL_CART: CartItem[] = [
  { id: 1, name: "Teclado", price: 120, quantity: 1 },
  { id: 2, name: "Ratón", price: 50, quantity: 2 },
];

export default function ShoppingCart() {
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);

  const updateQuantity = (id: number, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQ = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQ) };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalItems = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((sum, item) => sum + item.quantity * item.price, 0), [cart]);

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">7. Shopping Cart (useMemo)</h2>
      <ul className="space-y-4 mb-4">
        {cart.map(item => (
          <li key={item.id} className="flex items-center gap-4 border-b pb-2">
            <span className="flex-1">{item.name} (${item.price})</span>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(item.id, -1)} className="bg-gray-200 px-2 rounded">-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, 1)} className="bg-gray-200 px-2 rounded">+</button>
            </div>
            <span className="font-bold">${item.price * item.quantity}</span>
            <button onClick={() => removeItem(item.id)} className="text-red-500">Eliminar</button>
          </li>
        ))}
      </ul>
      <div className="bg-gray-100 p-4 rounded">
        <p><strong>Total productos:</strong> {totalItems}</p>
        <p className="text-xl mt-2"><strong>Total a pagar:</strong> ${totalPrice}</p>
      </div>
    </div>
  );
}
`,
  'ProductFilter.tsx': `"use client";
import { useState, useMemo } from 'react';

const PRODUCTS = [
  { id: 1, name: "Laptop", category: "Tecnología", price: 2500, stock: 5 },
  { id: 2, name: "Monitor", category: "Tecnología", price: 300, stock: 0 },
  { id: 3, name: "Silla", category: "Hogar", price: 150, stock: 10 },
  { id: 4, name: "Mesa", category: "Hogar", price: 80, stock: 2 },
];

export default function ProductFilter() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [inStockOnly, setInStockOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') result = result.filter(p => p.category === category);
    if (inStockOnly) result = result.filter(p => p.stock > 0);
    
    result = [...result].sort((a, b) => {
      return sortOrder === 'asc' ? a.price - b.price : b.price - a.price;
    });

    return result;
  }, [search, category, sortOrder, inStockOnly]);

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">8. Product Filter</h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <input type="text" placeholder="Buscar por nombre..." value={search} onChange={e => setSearch(e.target.value)} className="border p-2 rounded" />
        <select value={category} onChange={e => setCategory(e.target.value)} className="border p-2 rounded">
          <option value="All">Todas las categorías</option>
          <option value="Tecnología">Tecnología</option>
          <option value="Hogar">Hogar</option>
        </select>
        <select value={sortOrder} onChange={e => setSortOrder(e.target.value as 'asc' | 'desc')} className="border p-2 rounded">
          <option value="asc">Precio: Menor a mayor</option>
          <option value="desc">Precio: Mayor a menor</option>
        </select>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={inStockOnly} onChange={e => setInStockOnly(e.target.checked)} />
          Solo en stock
        </label>
      </div>
      <p className="mb-2">{filteredProducts.length} productos cumplen con los filtros.</p>
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500">No hay productos disponibles con los filtros seleccionados.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Nombre</th>
              <th className="border p-2">Categoría</th>
              <th className="border p-2">Precio</th>
              <th className="border p-2">Stock</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(p => (
              <tr key={p.id}>
                <td className="border p-2">{p.name}</td>
                <td className="border p-2">{p.category}</td>
                <td className="border p-2">${p.price}</td>
                <td className="border p-2">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
`,
  'FocusInput.tsx': `"use client";
import { useState, useRef, useEffect } from 'react';

export default function FocusInput() {
  const [text, setText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">9. Focus Input (useRef)</h2>
      <div className="flex gap-2 mb-4">
        <input 
          ref={inputRef} 
          type="text" 
          value={text} 
          onChange={e => setText(e.target.value)} 
          className="border p-2 rounded flex-1" 
          placeholder="Escribe algo..."
        />
        <button onClick={() => inputRef.current?.focus()} className="bg-blue-500 text-white px-4 py-2 rounded">
          Enfocar buscador
        </button>
      </div>
      <p className="mt-2 text-gray-600">Texto escrito: <strong>{text}</strong></p>
    </div>
  );
}
`,
  'TaskReducer.tsx': `"use client";
import { useReducer, useState } from 'react';

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

type Action = 
  | { type: 'ADD_TASK'; payload: string }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'EDIT_TASK'; payload: { id: string, title: string } }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'CLEAR_COMPLETED' };

function taskReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, { id: Date.now().toString(), title: action.payload, completed: false }];
    case 'TOGGLE_TASK':
      return state.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t);
    case 'EDIT_TASK':
      return state.map(t => t.id === action.payload.id ? { ...t, title: action.payload.title } : t);
    case 'DELETE_TASK':
      return state.filter(t => t.id !== action.payload);
    case 'CLEAR_COMPLETED':
      return state.filter(t => !t.completed);
    default:
      return state;
  }
}

export default function TaskReducer() {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [newTask, setNewTask] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    dispatch({ type: 'ADD_TASK', payload: newTask });
    setNewTask('');
  };

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">10. Task Reducer</h2>
      <form onSubmit={handleAdd} className="flex gap-2 mb-4">
        <input type="text" value={newTask} onChange={e => setNewTask(e.target.value)} className="border p-2 rounded flex-1" placeholder="Nueva tarea" />
        <button type="submit" className="bg-blue-500 text-white px-4 rounded">Agregar</button>
      </form>
      <button onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })} className="mb-4 text-sm text-red-500 underline">Eliminar completadas</button>
      <ul className="space-y-2">
        {tasks.map(t => (
          <li key={t.id} className="flex items-center gap-2 border p-2 rounded">
            <input type="checkbox" checked={t.completed} onChange={() => dispatch({ type: 'TOGGLE_TASK', payload: t.id })} className="w-5 h-5" />
            <input 
              type="text" 
              value={t.title} 
              onChange={(e) => dispatch({ type: 'EDIT_TASK', payload: { id: t.id, title: e.target.value } })}
              className={\`flex-1 p-1 \${t.completed ? 'line-through text-gray-400 bg-transparent border-none' : 'border rounded'}\`}
            />
            <button onClick={() => dispatch({ type: 'DELETE_TASK', payload: t.id })} className="bg-red-500 text-white px-2 py-1 rounded">X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
`,
  'ThemeContextApp.tsx': `"use client";
import React, { useState, useContext, createContext } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {}
});

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

function ThemedComponent() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';
  return (
    <div className={\`p-4 rounded-md mb-4 transition-colors duration-300 \${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'} border shadow-sm\`}>
      <h2 className="text-xl font-bold mb-4">11. Theme Context</h2>
      <p className="mb-4">El tema actual es: <strong>{theme}</strong></p>
      <button onClick={toggleTheme} className="px-4 py-2 bg-blue-500 text-white rounded">Cambiar Tema</button>
    </div>
  );
}

export default function ThemeContextApp() {
  return (
    <ThemeProvider>
      <ThemedComponent />
    </ThemeProvider>
  );
}
`,
  'AuthContextApp.tsx': `"use client";
import React, { useState, useContext, createContext } from 'react';

const AuthContext = createContext<{
  user: string | null;
  login: (name: string) => void;
  logout: () => void;
}>({
  user: null, login: () => {}, logout: () => {}
});

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const login = (name: string) => setUser(name);
  const logout = () => setUser(null);
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

function AuthView() {
  const { user, login, logout } = useContext(AuthContext);
  const [nameInput, setNameInput] = useState('');

  if (user) {
    return (
      <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
        <h2 className="text-xl font-bold mb-4">12. Auth Context - Perfil</h2>
        <p className="mb-4">Bienvenido, <strong>{user}</strong>!</p>
        <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded">Cerrar sesión</button>
      </div>
    );
  }

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">12. Auth Context - Login</h2>
      <div className="flex gap-2">
        <input type="text" value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="Tu nombre" className="border p-2 rounded" />
        <button onClick={() => login(nameInput)} className="bg-blue-500 text-white px-4 py-2 rounded">Iniciar Sesión</button>
      </div>
    </div>
  );
}

export default function AuthContextApp() {
  return (
    <AuthProvider>
      <AuthView />
    </AuthProvider>
  );
}
`,
  'ContactForm.tsx': `"use client";
import { useForm } from '@/hooks/useForm';

export default function ContactForm() {
  const { values, errors, handleChange, resetForm, validateAll } = useForm({
    nombre: '', email: '', mensaje: ''
  }, {
    nombre: (val) => val ? null : 'El nombre es obligatorio',
    email: (val) => val && val.includes('@') ? null : 'Correo inválido',
    mensaje: (val) => val ? null : 'El mensaje es obligatorio'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateAll()) {
      alert('Enviado: ' + JSON.stringify(values, null, 2));
      resetForm();
    }
  };

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">13. Custom Hook (useForm)</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div>
          <input type="text" name="nombre" value={values.nombre} onChange={handleChange} placeholder="Nombre" className="border p-2 rounded w-full" />
          {errors.nombre && <p className="text-red-500 text-sm">{errors.nombre}</p>}
        </div>
        <div>
          <input type="email" name="email" value={values.email} onChange={handleChange} placeholder="Email" className="border p-2 rounded w-full" />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>
        <div>
          <textarea name="mensaje" value={values.mensaje} onChange={handleChange} placeholder="Mensaje" className="border p-2 rounded w-full"></textarea>
          {errors.mensaje && <p className="text-red-500 text-sm">{errors.mensaje}</p>}
        </div>
        <div className="flex gap-2">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Enviar</button>
          <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded">Limpiar</button>
        </div>
      </form>
    </div>
  );
}
`,
  'PostList.tsx': `"use client";
import { useFetch } from '@/hooks/useFetch';

interface Post {
  id: number;
  title: string;
}

export default function PostList() {
  const { data, loading, error } = useFetch<Post[]>('https://jsonplaceholder.typicode.com/posts');

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800 max-h-96 overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">14. Custom Hook (useFetch)</h2>
      {loading && <p>Cargando posts...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {data && (
        <ul className="list-disc pl-5">
          {data.slice(0, 5).map(post => <li key={post.id}>{post.title}</li>)}
        </ul>
      )}
    </div>
  );
}
`,
  'UserDashboard.tsx': `"use client";
import { useState, useEffect, useMemo } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  active: boolean;
}

const INITIAL_USERS: User[] = [
  { id: 1, name: "Ana Pérez", email: "ana@email.com", role: "admin", active: true },
  { id: 2, name: "Luis Gómez", email: "luis@email.com", role: "user", active: false },
  { id: 3, name: "María Sol", email: "maria@email.com", role: "user", active: true },
];

export default function UserDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('dashboard-users');
    if (saved) setUsers(JSON.parse(saved));
    else setUsers(INITIAL_USERS);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem('dashboard-users', JSON.stringify(users));
  }, [users, mounted]);

  const toggleStatus = (id: number) => {
    setUsers(users.map(u => u.id === id ? { ...u, active: !u.active } : u));
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === 'All' || u.role === roleFilter;
      const matchStatus = statusFilter === 'All' || (statusFilter === 'active' ? u.active : !u.active);
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      active: users.filter(u => u.active).length,
      inactive: users.filter(u => !u.active).length,
      admins: users.filter(u => u.role === 'admin').length,
    };
  }, [users]);

  if (!mounted) return null;

  return (
    <div className="p-4 border rounded-md mb-4 bg-white shadow-sm text-gray-800">
      <h2 className="text-xl font-bold mb-4">15. User Dashboard Integrador</h2>
      
      <div className="grid grid-cols-4 gap-4 mb-6 bg-blue-50 p-4 rounded text-center">
        <div><p className="text-2xl font-bold">{stats.total}</p><p className="text-sm text-gray-600">Total</p></div>
        <div><p className="text-2xl font-bold text-green-600">{stats.active}</p><p className="text-sm text-gray-600">Activos</p></div>
        <div><p className="text-2xl font-bold text-red-600">{stats.inactive}</p><p className="text-sm text-gray-600">Inactivos</p></div>
        <div><p className="text-2xl font-bold text-purple-600">{stats.admins}</p><p className="text-sm text-gray-600">Admins</p></div>
      </div>

      <div className="flex gap-2 mb-4">
        <input type="text" placeholder="Buscar por nombre o correo" value={search} onChange={e => setSearch(e.target.value)} className="border p-2 rounded flex-1" />
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="border p-2 rounded">
          <option value="All">Todos los roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="guest">Guest</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border p-2 rounded">
          <option value="All">Cualquier estado</option>
          <option value="active">Activos</option>
          <option value="inactive">Inactivos</option>
        </select>
      </div>

      <table className="w-full border-collapse border border-gray-300 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Nombre</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Rol</th>
            <th className="border p-2">Estado</th>
            <th className="border p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(u => (
            <tr key={u.id} className="text-center">
              <td className="border p-2">{u.name}</td>
              <td className="border p-2">{u.email}</td>
              <td className="border p-2">{u.role}</td>
              <td className="border p-2">
                <span className={\`px-2 py-1 rounded text-white text-xs \${u.active ? 'bg-green-500' : 'bg-red-500'}\`}>
                  {u.active ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td className="border p-2 space-x-2">
                <button onClick={() => toggleStatus(u.id)} className="bg-gray-200 px-2 py-1 rounded text-xs hover:bg-gray-300">Cambiar Estado</button>
                <button onClick={() => deleteUser(u.id)} className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
`
};

for (const [filename, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(exercisesDir, filename), content);
}
console.log('Exercises generated successfully.');
