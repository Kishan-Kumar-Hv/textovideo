import React from 'react';
import { Sparkles, Layers, ShieldCheck, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="flex flex-col items-center overflow-hidden bg-[#FAFAFC] min-h-screen">
      {/* Background Soft Gradients */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Hero Section */}
      <div className="text-center w-full max-w-4xl mx-auto mt-24 mb-20 px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-indigo-600 text-xs font-bold mb-8 shadow-sm uppercase tracking-widest"
        >
          Our Mission
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 mb-6 leading-[1.1]"
        >
          Democratizing <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Cinematic Intelligence.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium"
        >
          We believe everyone is a storyteller. Veltrix was founded to remove the technical barriers between human imagination and video reality.
        </motion.p>
      </div>

      {/* Core Values / Features */}
      <div className="w-full max-w-6xl px-4 py-20 relative z-10 mb-20">
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-shadow">
               <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6"><Sparkles className="w-6 h-6" /></div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">AI-First Native</h3>
               <p className="text-slate-600 font-medium leading-relaxed">Built from the ground up prioritizing generative pathways over traditional rendering pipelines.</p>
            </div>
            
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-shadow">
               <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6"><Layers className="w-6 h-6" /></div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">Limitless Canvas</h3>
               <p className="text-slate-600 font-medium leading-relaxed">We provide artists with unbounded creative capabilities. If you can format it in text, it exists.</p>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-shadow">
               <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6"><ShieldCheck className="w-6 h-6" /></div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">Ethical Sourcing</h3>
               <p className="text-slate-600 font-medium leading-relaxed">Our models are trained on cleanly licensed assets to ensure creators own their final output entirely.</p>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-shadow">
               <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center mb-6"><HeartHandshake className="w-6 h-6" /></div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">Community First</h3>
               <p className="text-slate-600 font-medium leading-relaxed">Dedicated support and an ever-evolving model architecture mapped to what our creators want.</p>
            </div>
         </div>
      </div>

      {/* Leadership / Team (Abstract) */}
      <div className="w-full bg-slate-900 py-32 mt-10">
        <div className="max-w-6xl mx-auto px-4 text-center">
             <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Backed by the best.</h2>
             <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-16">Veltrix is engineered by former researchers from the top AI labs globally, combining their expertise in diffusion models and cinematography.</p>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {['Google Brain', 'DeepMind', 'Pixar', 'OpenAI'].map((company, i) => (
                  <div key={company} className="flex items-center justify-center p-8 bg-slate-800 rounded-3xl border border-white/5 opacity-80 hover:opacity-100 transition-opacity">
                     <span className="text-2xl font-black text-slate-300 tracking-wider uppercase">{company}</span>
                  </div>
                ))}
             </div>
        </div>
      </div>

    </div>
  );
};

export default About;
