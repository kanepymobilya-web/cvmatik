import React from 'react';
import { Mic, FileText, Download, ArrowRight } from 'lucide-react';

interface HomeProps {
  onStart: () => void;
}

export function Home({ onStart }: HomeProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center max-w-3xl mx-auto">
      <div className="mb-10 relative">
        <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 rounded-full w-48 h-48 mx-auto"></div>
        <div className="bg-white p-6 rounded-3xl shadow-2xl relative z-10 border border-indigo-50">
          <Mic size={64} className="text-indigo-600 animate-pulse" />
        </div>
      </div>
      
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
        Sesli <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">CV Oluşturucu</span>
      </h1>
      
      <p className="text-xl text-gray-600 mb-12 max-w-2xl leading-relaxed">
        Sadece konuşarak profesyonel özgeçmişinizi dakikalar içinde hazırlayın. 
        Yazmakla uğraşmayın, bırakın yapay zeka sizin için yazsın.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 w-full">
        <div className="flex flex-col items-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
          <div className="bg-indigo-100 p-4 rounded-full mb-4">
            <Mic size={28} className="text-indigo-600" />
          </div>
          <h3 className="font-bold text-gray-900 mb-2">1. Konuşun</h3>
          <p className="text-gray-500 text-sm">Sorulara sesli olarak cevap verin, sistem otomatik yazıya çevirsin.</p>
        </div>
        
        <div className="flex flex-col items-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
          <div className="bg-purple-100 p-4 rounded-full mb-4">
            <FileText size={28} className="text-purple-600" />
          </div>
          <h3 className="font-bold text-gray-900 mb-2">2. Tasarlansın</h3>
          <p className="text-gray-500 text-sm">Verdiğiniz bilgilerle modern ve profesyonel bir CV şablonu oluşturulsun.</p>
        </div>
        
        <div className="flex flex-col items-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
          <div className="bg-emerald-100 p-4 rounded-full mb-4">
            <Download size={28} className="text-emerald-600" />
          </div>
          <h3 className="font-bold text-gray-900 mb-2">3. İndirin</h3>
          <p className="text-gray-500 text-sm">Hazırlanan CV'nizi anında PDF formatında cihazınıza indirin.</p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="group flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-full font-bold text-lg shadow-xl hover:bg-gray-800 hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95"
      >
        Hemen Başla
        <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}
