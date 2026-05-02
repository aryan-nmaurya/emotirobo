import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Home as HomeIcon, Info } from 'lucide-react';

import Home from './pages/Home';
import Experience from './pages/Experience';
import About from './pages/About';

function App() {
  const location = useLocation();

  return (
    <div className="w-full min-h-screen flex flex-col font-sans">
      <nav className="fixed top-0 left-0 w-full z-50 glass px-6 py-4 flex justify-between items-center transition-all duration-300">
        <Link to="/" className="text-xl font-bold tracking-widest flex items-center gap-2">
          <Bot className="text-neon-blue" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">EMOTIROBO</span>
        </Link>
        <div className="flex gap-6">
          <Link to="/" className={`text-sm tracking-widest uppercase transition-colors hover:text-neon-blue ${location.pathname === '/' ? 'text-white' : 'text-gray-400'}`}>
            Home
          </Link>
          <Link to="/experience" className={`text-sm tracking-widest uppercase transition-colors hover:text-neon-blue ${location.pathname === '/experience' ? 'text-white' : 'text-gray-400'}`}>
            Experience
          </Link>
          <Link to="/about" className={`text-sm tracking-widest uppercase transition-colors hover:text-neon-blue ${location.pathname === '/about' ? 'text-white' : 'text-gray-400'}`}>
            About
          </Link>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
