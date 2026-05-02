import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full pt-32 px-6 md:px-24 flex justify-center items-center relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
        
        <div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">About<br />EmotiRobo.</h1>
          <p className="text-xl text-gray-400 font-light leading-relaxed mb-6">
            EmotiRobo is an exploration of human-computer interaction, blending advanced large language models with real-time 3D rendering to create an interface that feels genuinely alive.
          </p>
          <p className="text-gray-500 font-light leading-relaxed mb-8">
            The project demonstrates how semantic understanding can drive immersive UI experiences without relying on complex physics engines, using purely programmatic web technologies.
          </p>
        </div>

        <div className="flex flex-col justify-center space-y-6">
          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="text-sm font-mono tracking-widest text-neon-blue mb-4 uppercase">Frontend Stack</h3>
            <ul className="space-y-3 font-light text-gray-300">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-white"></span> React + Vite</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-white"></span> Tailwind CSS</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-white"></span> Three.js & React Three Fiber</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-white"></span> Framer Motion</li>
            </ul>
          </div>

          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="text-sm font-mono tracking-widest text-neon-purple mb-4 uppercase">Backend Stack</h3>
            <ul className="space-y-3 font-light text-gray-300">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-white"></span> FastAPI (Python)</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-white"></span> NVIDIA NIM API</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-white"></span> Meta Llama-3.1-8b-instruct</li>
            </ul>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
