import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Zap, Sparkles as SparklesIcon, Cpu, Globe, Shield, Code, Brain, Activity, UserCircle2, Heart, MessageSquare } from 'lucide-react';
import Scene from '../three/Scene';

export default function Home() {
  return (
    <div className="w-full relative bg-transparent">
      
      {/* 3D Background - Fixed */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Scene emotion="neutral" interactive={false} robotPosition={[2.5, 0, 0]} />
      </div>

      {/* Scrollable Content */}
      <div className="relative z-10 w-full pointer-events-none px-6 md:px-12 lg:px-24">

        {/* 1. HERO SECTION */}
        <div className="h-screen w-full flex flex-col justify-center pointer-events-auto">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-1 w-12 bg-neon-blue rounded-full"></div>
              <p className="tracking-[0.3em] text-neon-blue text-sm font-semibold uppercase">The Future of Interaction</p>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-6xl md:text-8xl font-bold leading-tight mb-6 tracking-tighter"
            >
              Meet <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500">EmotiRobo.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed font-light"
            >
              A responsive, cinematic AI companion that analyzes your sentiment and reacts in real-time with stunning visual feedback.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex gap-4"
            >
              <a href="/experience" className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                Start Experience
              </a>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Scroll Down</span>
            <ArrowDown className="w-4 h-4 text-gray-500 animate-bounce" />
          </motion.div>
        </div>

        {/* 2. FEATURES SECTION */}
        <div className="min-h-screen w-full flex flex-col justify-center pointer-events-auto py-24">
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-10 md:p-14 rounded-3xl max-w-2xl border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            
            <h2 className="text-4xl font-bold mb-10">Adaptive Intelligence</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                  <Brain className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Neural Sentiment Analysis</h3>
                  <p className="text-gray-400 font-light">Powered by NVIDIA NIM and Llama-3.1, EmotiRobo instantly understands the nuanced emotional context of your text inputs.</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                  <SparklesIcon className="w-6 h-6 text-neon-purple" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Cinematic 3D Engine</h3>
                  <p className="text-gray-400 font-light">Built entirely in React Three Fiber. Custom physical materials and dynamic lighting react seamlessly to every state change.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                  <Activity className="w-6 h-6 text-neon-red" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fluid State Machines</h3>
                  <p className="text-gray-400 font-light">Spring-physics driven animations ensure zero abrupt transitions. The robot feels genuinely alive and emotionally responsive.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3. TECHNICAL SPECS SECTION */}
        <div className="min-h-screen w-full flex flex-col justify-center pointer-events-auto py-24">
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Unprecedented<br/>Performance.</h2>
            <p className="text-xl text-gray-400 font-light mb-12">Engineered from the ground up to deliver 60FPS browser-based rendering without compromising on high-fidelity aesthetics.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-colors">
                <Zap className="w-8 h-8 text-yellow-400 mb-4" />
                <h4 className="text-2xl font-semibold mb-2">&lt; 50ms Latency</h4>
                <p className="text-gray-400 font-light text-sm">Real-time inference pipeline powered by highly optimized edge APIs.</p>
              </div>
              <div className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-colors">
                <Globe className="w-8 h-8 text-green-400 mb-4" />
                <h4 className="text-2xl font-semibold mb-2">WebGL 2.0</h4>
                <p className="text-gray-400 font-light text-sm">Utilizing advanced shaders and post-processing bloom directly in your browser.</p>
              </div>
              <div className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-colors">
                <Shield className="w-8 h-8 text-blue-400 mb-4" />
                <h4 className="text-2xl font-semibold mb-2">Stateless Privacy</h4>
                <p className="text-gray-400 font-light text-sm">Zero database requirements. Your emotional data is processed ephemerally and never stored.</p>
              </div>
              <div className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-colors">
                <Code className="w-8 h-8 text-pink-400 mb-4" />
                <h4 className="text-2xl font-semibold mb-2">Headless UI</h4>
                <p className="text-gray-400 font-light text-sm">Fully decoupled frontend architecture allowing infinite scalability.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4. EMOTIONAL SPECTRUM SECTION */}
        <div className="min-h-screen w-full flex flex-col justify-center pointer-events-auto py-24">
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">The Emotional Spectrum.</h2>
            <p className="text-xl text-gray-400 font-light mb-12">EmotiRobo dynamically shifts between 7 distinct states based on your sentiment.</p>
            
            <div className="flex flex-wrap gap-4">
              <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-3 border border-white/5 hover:border-white/20 transition-colors">
                <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_10px_#ffffff]"></div>
                <span className="font-mono text-lg text-white">NEUTRAL</span>
              </div>
              <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-3 border border-white/5 hover:border-neon-blue/50 transition-colors">
                <div className="w-3 h-3 rounded-full bg-neon-blue shadow-[0_0_10px_#00f3ff]"></div>
                <span className="font-mono text-lg text-neon-blue">HAPPY</span>
              </div>
              <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-3 border border-white/5 hover:border-neon-red/50 transition-colors">
                <div className="w-3 h-3 rounded-full bg-neon-red shadow-[0_0_10px_#ff003c]"></div>
                <span className="font-mono text-lg text-neon-red">ANGRY</span>
              </div>
              <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-3 border border-white/5 hover:border-[#4444aa]/50 transition-colors">
                <div className="w-3 h-3 rounded-full bg-[#4444aa] shadow-[0_0_10px_#4444aa]"></div>
                <span className="font-mono text-lg text-[#4444aa]">SAD</span>
              </div>
              <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-3 border border-white/5 hover:border-yellow-400/50 transition-colors">
                <div className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_10px_#facc15]"></div>
                <span className="font-mono text-lg text-yellow-400">SURPRISED</span>
              </div>
              <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-3 border border-white/5 hover:border-green-400/50 transition-colors">
                <div className="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]"></div>
                <span className="font-mono text-lg text-green-400">SCARED</span>
              </div>
              <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-3 border border-white/5 hover:border-orange-500/50 transition-colors">
                <div className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316]"></div>
                <span className="font-mono text-lg text-orange-500">CONFUSED</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 5. TESTIMONIALS SECTION */}
        <div className="min-h-screen w-full flex flex-col justify-center pointer-events-auto py-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="text-sm font-mono tracking-widest text-neon-blue mb-4 uppercase">User Feedback</h2>
            <h3 className="text-4xl font-bold mb-10">What they're saying</h3>
            
            <div className="space-y-6">
              <div className="glass p-6 rounded-2xl border-l-4 border-l-neon-blue">
                <div className="flex items-center gap-4 mb-3">
                  <UserCircle2 className="w-10 h-10 text-gray-400" />
                  <div>
                    <h5 className="font-semibold text-white">Sarah Jenkins</h5>
                    <p className="text-xs text-gray-500">UX Researcher</p>
                  </div>
                </div>
                <p className="text-gray-300 font-light italic">"The way the physical materials react to the programmatic lighting is nothing short of magical. It genuinely feels like a companion rather than a script."</p>
              </div>

              <div className="glass p-6 rounded-2xl border-l-4 border-l-neon-purple ml-8">
                <div className="flex items-center gap-4 mb-3">
                  <UserCircle2 className="w-10 h-10 text-gray-400" />
                  <div>
                    <h5 className="font-semibold text-white">Dr. Alex Chen</h5>
                    <p className="text-xs text-gray-500">AI Ethicist</p>
                  </div>
                </div>
                <p className="text-gray-300 font-light italic">"A brilliant demonstration of empathetic UI. The smooth state interpolations prevent the uncanny valley effect entirely."</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 5. CTA SECTION */}
        <div className="min-h-screen w-full flex flex-col justify-center items-center text-center pointer-events-auto py-24 pb-48">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl glass-panel p-16 rounded-[3rem] border border-white/20 relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 pointer-events-none"></div>
            
            <Heart className="w-16 h-16 text-neon-red mx-auto mb-6 animate-pulse" />
            <h2 className="text-5xl md:text-7xl font-bold mb-6">Ready to interact?</h2>
            <p className="text-xl text-gray-300 font-light mb-10 max-w-xl mx-auto">
              Experience the next generation of web-based emotional intelligence. No sign-ups. No data tracking.
            </p>
            
            <a href="/experience" className="inline-flex items-center justify-center px-10 py-5 bg-white text-black text-lg font-bold rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.4)]">
              <MessageSquare className="w-5 h-5 mr-3" />
              Talk to EmotiRobo
            </a>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
