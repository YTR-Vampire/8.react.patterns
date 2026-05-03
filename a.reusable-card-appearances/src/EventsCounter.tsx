import { useState } from 'react';

export function EventsCounter() {
  const [count, setCount] = useState(3);

  return (
    <div className="text-center">
      <div className="text-6xl font-black text-gray-800 leading-none mb-2">{count}</div>
      <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mb-6">Active Events</p>
      
      <div className="flex gap-3 justify-center">
        <button 
          onClick={() => setCount(Math.max(0, count - 1))}
          className="w-12 h-12 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full font-bold text-xl transition-colors"
        >
          -
        </button>
        <button 
          onClick={() => setCount(count + 1)}
          className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-200"
        >
          + Add
        </button>
      </div>
    </div>
  );
}