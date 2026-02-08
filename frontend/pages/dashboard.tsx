import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../src/services/auth';
import api, { Todo } from '../src/services/api';
import TodoForm from '../src/components/TodoForm';
import TodoList from '../src/components/TodoList';
import { LogOut, CheckCircle2, User as UserIcon, Loader2, LayoutDashboard } from 'lucide-react';
import ChatBotWidget from '../src/components/ChatBotWidget';

const Dashboard = () => {
  const { user, signout, isAuthenticated, loading } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated()) {
        router.push('/signin');
      } else if (isAuthenticated()) {
        fetchTodos();
      }
    }
  }, [loading, isAuthenticated, router]);

  const fetchTodos = async () => {
    try {
      const data = await api.getTodos();
      setTodos(data);
    } catch (error) {
      console.error('Failed to fetch todos:', error);
    } finally {
      setIsInitialLoading(false);
    }
  };

  const handleAddTodo = async (title: string, description?: string) => {
    try {
      const newTodo = await api.createTodo(title, description);
      setTodos([newTodo, ...todos]);
    } catch (error) {
      console.error('Failed to add todo:', error);
    }
  };

  const handleUpdateTodo = async (id: string, updates: Partial<Todo>) => {
    try {
      const updated = await api.updateTodo(id, updates);
      setTodos(todos.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      await api.deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  const handleToggleComplete = async (id: string) => {
    try {
      const updated = await api.toggleTodoCompletion(id);
      setTodos(todos.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  };

  if (loading || isInitialLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 space-y-4">
        <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
        <p className="text-gray-500 font-semibold text-sm uppercase tracking-wider">Loading Productivity Suite</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Premium Navbar */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 py-3 items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-tr from-blue-600 to-cyan-600 p-2.5 rounded-xl shadow-md shadow-blue-100">
                <CheckCircle2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900 tracking-tight block leading-none">TaskFlow Pro</span>
                <span className="text-[10px] font-medium text-blue-500 uppercase tracking-wide">Productivity Suite</span>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="hidden md:flex items-center space-x-3 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                   <UserIcon size={16} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-medium text-gray-400 uppercase leading-none">Signed in as</span>
                  <span className="text-sm font-medium text-gray-700">{user?.email.split('@')[0]}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  signout();
                  router.push('/signin');
                }}
                className="group flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
              >
                <LogOut className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content Area */}
      <main className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: Stats & Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-700 p-6 rounded-2xl text-white shadow-lg shadow-blue-100 relative overflow-hidden">
               <LayoutDashboard className="absolute top-[-15px] right-[-15px] h-24 w-24 opacity-10 rotate-12" />
               <h1 className="text-2xl font-bold tracking-tight">Productivity Overview</h1>
               <p className="mt-1 text-blue-100 font-medium">You have {todos.filter(t => !t.completed).length} tasks remaining today.</p>
               <div className="mt-4 h-2.5 w-full bg-white/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-1000"
                    style={{ width: `${todos.length > 0 ? (todos.filter(t => t.completed).length / todos.length) * 100 : 0}%` }}
                  ></div>
               </div>
            </div>

            <div className="bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
               <TodoForm onAddTodo={handleAddTodo} />
            </div>
          </div>

          {/* Right Column: The List */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-4 px-1">
              <h2 className="text-lg font-semibold text-gray-800 tracking-tight">Task Board</h2>
              <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-0.5 rounded-full uppercase">
                {todos.length} Items
              </span>
            </div>

            <div className="space-y-3">
              <TodoList
                todos={todos}
                onUpdateTodo={handleUpdateTodo}
                onDeleteTodo={handleDeleteTodo}
                onToggleComplete={handleToggleComplete}
              />
            </div>
          </div>

        </div>
      </main>

      {/* Chatbot Widget */}
      <ChatBotWidget />
    </div>
  );
};

export default Dashboard;