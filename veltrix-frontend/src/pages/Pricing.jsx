import React from 'react';
import { Check, Flame, ArrowRight, Zap, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing = () => {
  return (
    <div className="flex flex-col items-center bg-[#FAFAFC] min-h-screen py-24 px-4 overflow-hidden">
      
      {/* Background Soft Gradients */}
      <div className="absolute top-0 right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="text-center w-full max-w-3xl mx-auto mb-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-indigo-600 text-xs font-bold mb-6 shadow-sm uppercase tracking-widest"
        >
          Membership
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 mb-6 leading-[1.1]"
        >
          Unlock your <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Pro membership</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium"
        >
          No complex tiers. Just a simple, highly-capable professional suite designed to bring your creative vision to reality in seconds.
        </motion.p>
      </div>

      <div className="w-full max-w-5xl mx-auto grid md:grid-cols-2 gap-8 relative z-10">
         
         {/* Free Tier */}
         <motion.div 
           initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
           className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col"
         >
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Creator</h3>
            <p className="text-slate-500 font-medium mb-8">Experiment with AI video completely free.</p>
            
            <div className="mb-8">
               <span className="text-5xl font-black text-slate-900">$0</span>
               <span className="text-slate-500 font-medium">/forever</span>
            </div>
            
            <button className="w-full bg-slate-900 text-white font-bold text-lg py-4 rounded-2xl mb-10 hover:bg-black hover:shadow-lg transition-all flex items-center justify-center gap-2">
              Start for Free <ArrowRight className="w-5 h-5"/>
            </button>
            
            <div className="space-y-4">
               {[
                 '1,000 Generation Tokens / month',
                 'Standard 1080p Export',
                 'Base Cinematic & Social Models',
                 'Community Forum Access'
               ].map(feat => (
                 <div key={feat} className="flex items-center gap-3">
                   <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                     <Check className="w-3 h-3 text-slate-600" />
                   </div>
                   <span className="text-slate-700 font-medium">{feat}</span>
                 </div>
               ))}
            </div>
         </motion.div>

         {/* Pro Tier (Medeo highly visual callout) */}
         <motion.div 
           initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
           className="bg-slate-900 p-8 md:p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col group"
         >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full transition-transform group-hover:scale-110 duration-1000" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold text-white">Pro Model</h3>
                <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                  <Flame className="w-3 h-3" /> Most Popular
                </span>
              </div>
              <p className="text-slate-400 font-medium mb-8">The complete powerhouse for content creators.</p>
              
              <div className="mb-8 flex items-end gap-2">
                 <span className="text-5xl font-black text-white">$12</span>
                 <span className="text-slate-400 font-medium block pb-1">/mo via Stripe</span>
              </div>
              
              <button className="w-full bg-indigo-600 text-white font-bold text-lg py-4 rounded-2xl mb-10 hover:bg-indigo-500 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all flex items-center justify-center gap-2">
                Unlock Pro Membership <Zap className="w-5 h-5"/>
              </button>
              
              <div className="space-y-4">
                 {[
                   '10,000 Generation Tokens / month',
                   'Up to 4K Ultra-Resolution Output',
                   'Veltrix Pipeline v2 (All 10 Models)',
                   'Scene Breakdown Editor Access',
                   'Commercial Usage Rights',
                   'Priority Generation Queue'
                 ].map(feat => (
                   <div key={feat} className="flex items-center gap-3">
                     <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                       <Check className="w-3 h-3 text-indigo-300" />
                     </div>
                     <span className="text-slate-200 font-medium">{feat}</span>
                   </div>
                 ))}
              </div>
            </div>
         </motion.div>

      </div>

    </div>
  );
};

export default Pricing;
