import React, { useState } from 'react';
import { Todo } from '../services/api';
import { Edit3, Trash2, Check, X, Calendar, Clock } from 'lucide-react'; // npm install lucide-react

interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onUpdate, onDelete, onToggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);

  const handleSave = () => {
    onUpdate(todo.id, { title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setIsEditing(false);
  };

  return (
    <li className={`group list-none transition-all duration-300 ${
      todo.completed ? 'opacity-80' : 'opacity-100'
    }`}>
      <div className={`p-4 rounded-xl border transition-all duration-300 ${
        todo.completed
          ? 'bg-gray-50 border-gray-200'
          : 'bg-white shadow-sm hover:shadow-md border-gray-100'
      }`}>
        <div className="flex items-start justify-between">
          <div className="flex items-start flex-1">
            {/* Custom Checkbox */}
            <div className="pt-0.5">
              <button
                onClick={() => onToggleComplete(todo.id)}
                className={`h-5 w-5 rounded-md border flex items-center justify-center transition-all duration-200 ${
                  todo.completed
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'bg-white border-gray-300 hover:border-blue-500'
                }`}
              >
                {todo.completed && <Check className="h-3.5 w-3.5 stroke-[4px]" />}
              </button>
            </div>

            <div className="ml-3.5 flex-1">
              {isEditing ? (
                <div className="space-y-2.5 animate-in fade-in slide-in-from-top-2 duration-200">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="block w-full px-2.5 py-1.5 bg-white border border-blue-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Task title"
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="block w-full px-2.5 py-1.5 bg-white border border-blue-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                    rows={2}
                    placeholder="Task description"
                  />
                  <div className="flex space-x-1.5">
                    <button
                      onClick={handleSave}
                      className="flex items-center px-2.5 py-1 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 transition-colors"
                    >
                      <Check className="h-2.5 w-2.5 mr-1" /> Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md hover:bg-gray-200 transition-colors"
                    >
                      <X className="h-2.5 w-2.5 mr-1" /> Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className={`text-sm font-medium transition-all duration-300 ${
                    todo.completed ? 'text-gray-400 line-through' : 'text-gray-800'
                  }`}>
                    {todo.title}
                  </h3>
                  {todo.description && (
                    <p className={`mt-1 text-xs leading-relaxed ${
                      todo.completed ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {todo.description}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          {!isEditing && (
            <div className="flex items-center ml-3 space-x-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={() => setIsEditing(true)}
                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all"
                title="Edit Task"
              >
                <Edit3 className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all"
                title="Delete Task"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Footer info: Dates */}
        <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[8px] font-medium uppercase tracking-wide text-gray-400">
          <div className="flex items-center">
            <Calendar className="h-2.5 w-2.5 mr-1" />
            Created: {new Date(todo.created_at).toLocaleDateString()}
          </div>
          <div className="flex items-center">
            <Clock className="h-2.5 w-2.5 mr-1" />
            Updated: {new Date(todo.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </li>
  );
};

export default TodoItem;