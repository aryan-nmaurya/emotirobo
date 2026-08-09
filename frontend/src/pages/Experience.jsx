import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import axios from 'axios';
import Scene from '../three/Scene';

export default function Experience() {
  const [input, setInput] = useState('');
  const [emotion, setEmotion] = useState('neutral');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello there. Talk to me, and I will analyze your sentiment.", sender: 'system' }
  ]);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Re-focus the input box automatically when loading finishes
  useEffect(() => {
    if (!loading && inputRef.current) {
      inputRef.current.focus();
    }
  }, [loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { id: Date.now(), text: userMessage, sender: 'user' }]);
    setLoading(true);

    try {
      // In development, Vite and FastAPI run on separate localhost ports. Use
      // the backend directly for both localhost and 127.0.0.1; in production,
      // the frontend is served by FastAPI and can use the same origin.
      const isLocalDevelopment = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      const apiUrl = isLocalDevelopment
        ? `${window.location.protocol}//${window.location.hostname}:8080`
        : window.location.origin;
        
      const response = await axios.post(`${apiUrl}/analyze`, {
        text: userMessage
      });
      
      const newEmotion = response.data.emotion;
      setEmotion(newEmotion);
      
      // Add a small system acknowledgement
      setTimeout(() => {
        const reactions = {
          happy: "I sense you are feeling positive. I'm happy too!",
          angry: "I detect anger. My systems are on high alert.",
          sad: "I sense sadness. I'm lowering my energy levels.",
          neutral: "I am observing a neutral state.",
          surprised: "Wow! I did not expect that either. How fascinating!",
          scared: "Oh no... I am picking up fear. Do not worry, I am here.",
          confused: "I am processing... Wait, I am a bit confused."
        };
        const responseText = reactions[newEmotion] || reactions.neutral;
        
        // Use Web Speech API for TTS
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel(); // Stop any current speech
          const utterance = new SpeechSynthesisUtterance(responseText);
          
          // Adjust tone/pitch/rate based on emotion
          switch(newEmotion) {
            case 'happy':
              utterance.pitch = 1.5;
              utterance.rate = 1.2;
              break;
            case 'angry':
              utterance.pitch = 0.5;
              utterance.rate = 1.1; // Fast and deep
              break;
            case 'sad':
              utterance.pitch = 0.7;
              utterance.rate = 0.7; // Slow and low
              break;
            case 'surprised':
              utterance.pitch = 1.8;
              utterance.rate = 1.4; // High and fast
              break;
            case 'scared':
              utterance.pitch = 1.6;
              utterance.rate = 1.3; // High and fast stuttery feel
              break;
            case 'confused':
              utterance.pitch = 1.2;
              utterance.rate = 0.8; // Slow, questioning
              break;
            default:
              utterance.pitch = 1.0;
              utterance.rate = 0.95;
              break;
          }

          window.speechSynthesis.speak(utterance);
        }

        setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: 'system' }]);
        setLoading(false);
      }, 500);

    } catch (error) {
      console.error("Error analyzing emotion:", error);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: "Error connecting to neural network.", sender: 'system', isError: true }]);
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full h-screen relative overflow-hidden"
    >
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Scene emotion={emotion} interactive={true} />
      </div>

      {/* Emotion Indicator */}
      <div className="absolute top-24 right-8 z-20 glass px-6 py-3 rounded-full flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${
          emotion === 'happy' ? 'bg-neon-blue shadow-[0_0_10px_#00f3ff]' :
          emotion === 'angry' ? 'bg-neon-red shadow-[0_0_10px_#ff003c]' :
          emotion === 'sad' ? 'bg-[#4444aa] shadow-[0_0_10px_#4444aa]' :
          emotion === 'surprised' ? 'bg-yellow-400 shadow-[0_0_10px_#facc15]' :
          emotion === 'scared' ? 'bg-green-400 shadow-[0_0_10px_#4ade80]' :
          emotion === 'confused' ? 'bg-orange-500 shadow-[0_0_10px_#f97316]' :
          'bg-white shadow-[0_0_10px_#ffffff]'
        }`}></div>
        <span className="text-sm font-mono uppercase tracking-widest text-gray-300">State: {emotion}</span>
      </div>

      {/* Chat Interface overlay */}
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20 flex justify-center pointer-events-none">
        <div className="w-full max-w-3xl flex flex-col pointer-events-auto">
          
          {/* Messages Area */}
          <div className="max-h-[40vh] overflow-y-auto mb-6 flex flex-col gap-4 px-2 no-scrollbar">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'self-end glass-panel bg-white/10 text-white rounded-br-sm' 
                      : msg.isError 
                        ? 'self-start glass-panel border-neon-red/50 text-neon-red rounded-bl-sm'
                        : 'self-start glass-panel text-gray-200 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="self-start p-4 text-gray-400 flex items-center gap-2 text-sm"
                >
                  <Loader2 className="w-4 h-4 animate-spin text-neon-blue" />
                  Analyzing cognitive patterns...
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <form onSubmit={handleSubmit} className="relative glass-panel rounded-full overflow-hidden flex items-center border-white/20">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell me how you're feeling today..."
              className="w-full bg-transparent border-none outline-none text-white px-8 py-5 text-lg font-light placeholder:text-gray-500"
              disabled={loading}
            />
            <button 
              type="submit" 
              disabled={loading || !input.trim()}
              className="absolute right-3 p-3 bg-white text-black rounded-full hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>

        </div>
      </div>
    </motion.div>
  );
}
