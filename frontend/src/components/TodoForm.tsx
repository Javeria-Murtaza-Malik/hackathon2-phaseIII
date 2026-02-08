import React, { useState } from 'react';
import { PlusCircle, AlignLeft, Type } from 'lucide-react'; // Optional: npm install lucide-react

interface TodoFormProps {
  onAddTodo: (title: string, description?: string) => void;
}

const TodoForm: React.FC<TodoFormProps> = ({ onAddTodo }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    onAddTodo(title, description);

    setTitle('');
    setDescription('');
  };

  return (
    <div className={`transition-all duration-300 transform ${isFocused ? 'scale-[1.01]' : 'scale-100'}`}>
      <form
        onSubmit={handleSubmit}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="bg-white/95 backdrop-blur-sm shadow-md rounded-xl p-5 border border-gray-100"
      >
        <div className="space-y-4">
          {/* Title Input */}
          <div>
            <label htmlFor="title" className="flex items-center text-xs font-medium text-blue-600 uppercase tracking-wide mb-1.5 ml-1">
              <Type className="h-3 w-3 mr-1" />
              Task Title
            </label>
            <div className="relative group">
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="block w-full px-4 py-2.5 bg-gray-50/70 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
                placeholder="Enter task title..."
              />
            </div>
          </div>

          {/* Description Input */}
          <div>
            <label htmlFor="description" className="flex items-center text-xs font-medium text-blue-600 uppercase tracking-wide mb-1.5 ml-1">
              <AlignLeft className="h-3 w-3 mr-1" />
              Notes (Optional)
            </label>
            <textarea
              id="description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="block w-full px-4 py-2.5 bg-gray-50/70 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200 resize-none"
              placeholder="Add task details..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-1.5">
            <button
              type="submit"
              className="group inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <PlusCircle className="h-4 w-4 mr-2 group-hover:rotate-90 transition-transform duration-300" />
              Add Task
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;