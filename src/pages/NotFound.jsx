import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
      {/* Background Ambience similar to Home */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px] animate-pulse"></div>
         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-900/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative mb-8 z-10">
        <h1 className="text-9xl font-bold bg-gradient-to-b from-white to-slate-600 bg-clip-text text-transparent">
          404
        </h1>
      </div>
      
      <h2 className="text-2xl md:text-3xl font-light tracking-[0.2em] mb-6 z-10 text-sky-500 uppercase">
        Coordinates Lost
      </h2>
      
      <p className="text-slate-400 max-w-md mb-12 font-serif text-lg leading-relaxed z-10">
        The sector you are attempting to access does not exist in this dimension.
      </p>
      
      <Link 
        to="/" 
        className="px-8 py-3 border border-slate-700 hover:bg-white hover:text-black transition-all duration-300 font-mono text-sm uppercase tracking-widest z-10"
      >
        Return to Home
      </Link>
    </div>
  );
}
