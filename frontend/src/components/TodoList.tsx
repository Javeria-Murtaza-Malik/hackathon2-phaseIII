import React from 'react';
import { Todo } from '../services/api';
import TodoItem from './TodoItem';
import { ClipboardList, Sparkles } from 'lucide-react'; // npm install lucide-react

interface TodoListProps {
  todos: Todo[];
  onUpdateTodo: (id: string, updates: Partial<Todo>) => void;
  onDeleteTodo: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onUpdateTodo, onDeleteTodo, onToggleComplete }) => {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white/70 backdrop-blur-sm rounded-xl border-2 border-dashed border-gray-200 animate-in fade-in zoom-in duration-500">
        <div className="relative mb-3">
          <ClipboardList className="h-14 w-14 text-gray-300" />
          <Sparkles className="h-5 w-5 text-blue-400 absolute -top-0.5 -right-0.5 animate-pulse" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800">Your task board is empty</h3>
        <p className="mt-1.5 text-gray-500 max-w-xs mx-auto">
          No tasks yet. Add a new task to get started with your productivity journey!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-xs font-medium uppercase tracking-wider text-gray-400">
          Active Tasks ({todos.length})
        </h2>
      </div>
      <ul className="space-y-2.5">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onUpdate={onUpdateTodo}
            onDelete={onDeleteTodo}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;