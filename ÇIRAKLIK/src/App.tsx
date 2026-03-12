import React, { useState } from 'react';
import { Home } from './components/Home';
import { Wizard } from './components/Wizard';

export default function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <header className="w-full p-6 flex justify-between items-center border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setStarted(false)}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <span className="text-white font-bold text-xl">CV</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-800">SesliCV</span>
        </div>
        <nav className="hidden sm:flex gap-6 text-sm font-medium text-gray-500">
          <a href="#" className="hover:text-indigo-600 transition-colors">Nasıl Çalışır?</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Şablonlar</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">İletişim</a>
        </nav>
      </header>

      <main className="w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {!started ? (
          <Home onStart={() => setStarted(true)} />
        ) : (
          <Wizard />
        )}
      </main>
      
      <footer className="w-full py-8 text-center text-gray-400 text-sm border-t border-gray-200 mt-auto bg-white">
        <p>© {new Date().getFullYear()} SesliCV. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
}
