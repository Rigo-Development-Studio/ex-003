import React, { useState } from 'react';

export function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-slate-800 rounded-xl shadow-2xl p-8 border border-slate-700 text-center">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400 mb-4">
          Ex-003 Studio Dashboard
        </h1>
        <p className="text-slate-300 mb-6">
          Project integrity verified and fully initialized with modern React, TypeScript, and Vite architecture.
        </p>
        <div className="bg-slate-900 rounded-lg p-4 mb-6 border border-slate-700">
          <span className="text-sm text-slate-400 block mb-1">Interactive Counter Check</span>
          <span className="text-4xl font-extrabold text-blue-400">{count}</span>
        </div>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-semibold rounded-lg shadow-lg transition duration-200 transform active:scale-95"
        >
          Increment Counter
        </button>
      </div>
    </div>
  );
}

export default App;
