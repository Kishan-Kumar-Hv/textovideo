import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, LayoutTemplate, Layers, Wand2, ArrowRight, Video, FileText, Image as ImageIcon, Link as LinkIcon, Edit3, ImagePlus, UserCircle, Play, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Premium 3D Tilt Card Component
const TiltCard = ({ children, className }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 20 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ perspective: 1000 }}
      className={`w-full relative ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-transparent to-purple-500/10 opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-[2rem]" />
      {children}
    </motion.div>
  );
};

const Landing = () => {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="flex flex-col items-center overflow-hidden bg-[#FAFAFC] relative">
      
      {/* Dynamic 3D Ambient Orbs */}
      <motion.div 
        animate={{ y: [0, -30, 0], scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[50vh] h-[50vh] bg-gradient-to-br from-indigo-400/20 to-cyan-400/20 blur-[120px] rounded-full pointer-events-none" 
      />
      <motion.div 
        animate={{ y: [0, 40, 0], scale: [1, 1.2, 1], rotate: [0, -90, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute top-[20%] right-[-5%] w-[40vh] h-[40vh] bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-[100px] rounded-full pointer-events-none" 
      />

      {/* Hero Section */}
      <motion.div 
        style={{ y: yHero, opacity: opacityHero }}
        className="text-center w-full max-w-5xl mx-auto mt-28 mb-24 px-4 relative z-10"
      >
        <motion.div 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-slate-200/50 text-slate-700 text-xs font-semibold mb-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        >
          <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow-inner font-bold">Veltrix 2.0</span>
          Next-Generation AI Video Model <ArrowRight className="w-3 h-3 text-slate-400" />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-9xl font-black tracking-tighter text-slate-900 mb-6 leading-[1.0] relative"
        >
          Real Talk, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-indigo-600 via-purple-600 to-indigo-800 drop-shadow-sm">Reel Gold.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-3xl text-slate-500 mb-12 max-w-3xl mx-auto font-medium tracking-tight"
        >
          Make great videos by chatting with AI.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/auth" className="relative group w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-full text-lg font-bold transition-all shadow-[0_20px_40px_rgba(0,0,0,0.15)] flex justify-center items-center gap-3 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity" />
            Start for Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 rounded-full text-lg font-bold bg-white/60 backdrop-blur-md border border-slate-200/50 hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all text-slate-900 group">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-3 h-3 fill-slate-900" />
            </div>
            Watch Demo
          </button>
        </motion.div>
      </motion.div>

      {/* 3D Cinematic Chat Interface */}
      <motion.div 
        initial={{ opacity: 0, y: 100, rotateX: 10 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[1400px] px-4 md:px-8 relative z-20 mb-40 perspective-[2000px]"
      >
        <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[3rem] p-4 shadow-[0_40px_100px_rgba(0,0,0,0.08)] relative flex flex-col lg:flex-row gap-4 h-auto lg:h-[700px] ring-1 ring-slate-900/5 overflow-hidden">
          
          <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/20 z-0 pointer-events-none" />

          {/* Left: Chat interface */}
          <div className="w-full lg:w-[400px] bg-white/80 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/60 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative z-10 shrink-0">
            <h3 className="font-extrabold text-slate-900 mb-8 flex items-center gap-3 text-xl"><MessageSquare className="w-6 h-6 text-indigo-600"/> Copilot AI</h3>
            
            <div className="flex-1 flex flex-col gap-6">
              <motion.div initial={{opacity:0, x:-20}} whileInView={{opacity:1, x:0}} transition={{delay: 0.2}} className="bg-slate-50 border border-slate-100 p-5 rounded-3xl rounded-tr-sm text-[15px] font-medium text-slate-700 shadow-sm self-end">
                Generate a cinematic shot of a futuristic city in the clouds.
              </motion.div>
              <motion.div initial={{opacity:0, x:20}} whileInView={{opacity:1, x:0}} transition={{delay: 0.6}} className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100/50 p-5 rounded-3xl rounded-tl-sm text-[15px] font-medium text-indigo-900 shadow-sm self-start relative">
                <Sparkles className="absolute -top-2 -left-2 w-5 h-5 text-indigo-400 animate-pulse" />
                Generating your scene. Applied cinematic lighting and 4k resolution...
              </motion.div>
              <motion.div initial={{opacity:0, x:-20}} whileInView={{opacity:1, x:0}} transition={{delay: 1.2}} className="bg-slate-50 border border-slate-100 p-5 rounded-3xl rounded-tr-sm text-[15px] font-medium text-slate-700 shadow-sm self-end mt-auto">
                Make the clouds darker and add a sunset glow.
              </motion.div>
            </div>
            
            <div className="mt-8 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center gap-3 text-slate-400 group focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
               <span className="text-[15px] font-medium w-full outline-none">Type your vision here...</span>
               <div className="ml-auto bg-slate-900 w-10 h-10 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform cursor-pointer">
                 <ArrowRight className="w-5 h-5 text-white" />
               </div>
            </div>
          </div>
          
          {/* Right: Output Video */}
          <div className="w-full lg:flex-1 bg-[#05050A] rounded-[2.5rem] overflow-hidden relative flex flex-col group shadow-2xl relative z-10">
            <motion.div 
               whileHover={{ scale: 1.05 }} transition={{ duration: 1.5 }}
               className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2525&auto=format&fit=crop')] bg-cover bg-center opacity-90" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            
            {/* Faux Render HUD */}
            <div className="absolute top-6 left-6 flex gap-2">
               <div className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/80 text-xs font-bold font-mono">4K UHD</div>
               <div className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/80 text-xs font-bold font-mono flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"/> REC</div>
            </div>

            <div className="mt-auto p-8 relative z-10 flex items-end justify-between w-full">
              <div>
                 <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-white text-xs font-extrabold uppercase tracking-widest mb-4 inline-block shadow-sm">Generated Render</span>
                 <h2 className="text-4xl md:text-5xl font-black text-white drop-shadow-xl tracking-tight">Futuristic Cloud City</h2>
              </div>
              <motion.div whileHover={{ scale: 1.1 }} className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center cursor-pointer shadow-2xl">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
              </motion.div>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Philosophy Section */}
      <div className="w-full max-w-7xl px-6 mb-40 flex flex-col items-center">
         <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black text-slate-900 mb-20 text-center tracking-tighter"
          >
            Chat it. <span className="text-slate-300">Clip it.</span>
          </motion.h2>
         
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {[
              { icon: MessageSquare, title: 'Chat Creation', color: 'text-indigo-600', bg: 'bg-indigo-100/50', desc: "If you can text, you can create. Turn ideas into video reality instantly." },
              { icon: Edit3, title: 'Chat Editing', color: 'text-purple-600', bg: 'bg-purple-100/50', desc: "Say 'Make this faster', and the video updates instantly. Your word is law." },
              { icon: UserCircle, title: 'Character Lock', color: 'text-cyan-600', bg: 'bg-cyan-100/50', desc: "Lock an identity. Generate them in new emotions retaining visual match." },
              { icon: Layers, title: 'All-Purpose', color: 'text-emerald-600', bg: 'bg-emerald-100/50', desc: "From marketing ads to animated shorts, create it all inside one flow." }
            ].map((f, i) => (
              <TiltCard key={i} className="bg-white border border-slate-200/60 p-8 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full">
                 <div className={`w-14 h-14 ${f.bg} ${f.color} rounded-2xl flex items-center justify-center mb-6 ring-1 ring-black/5`}>
                   <f.icon className="w-7 h-7" />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{f.title}</h3>
                 <p className="text-slate-500 leading-relaxed font-medium">{f.desc}</p>
              </TiltCard>
            ))}
         </div>
      </div>

      {/* Stunning 3D Bento Grid */}
      <div className="w-full bg-[#05050A] py-40 rounded-t-[4rem] relative overflow-hidden">
        {/* Deep glows */}
        <div className="absolute top-0 right-[-20%] w-[80%] h-[80%] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-24">
             <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">Ingest <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">anything.</span></h2>
             <p className="text-2xl text-slate-400 max-w-3xl mx-auto font-medium">Veltrix handles multi-modal data types, translating them perfectly into cinematic video formats.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
             
             {/* Huge Bento Cell */}
             <motion.div 
               whileHover={{ scale: 0.98 }} transition={{ duration: 0.4 }}
               className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-slate-900/80 to-slate-800/80 rounded-[3rem] p-10 border border-white/10 relative overflow-hidden group shadow-2xl backdrop-blur-xl flex flex-col justify-end"
             >
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-colors duration-700" />
               <motion.div 
                 initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
                 className="relative z-10"
               >
                 <div className="w-20 h-20 bg-black/50 backdrop-blur-md rounded-3xl flex items-center justify-center mb-8 border border-white/10 ring-1 ring-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                   <FileText className="w-10 h-10 text-indigo-400" />
                 </div>
                 <h3 className="text-5xl font-black text-white mb-4 tracking-tight drop-shadow-md">Blog to Video</h3>
                 <p className="text-xl text-slate-300 font-medium max-w-lg leading-relaxed">Instantly transform long-form essays, articles, and text blocks into deeply immersive, auto-narrated social media documentaries.</p>
               </motion.div>
             </motion.div>

             {/* Small Bento Cells */}
             <motion.div whileHover={{ scale: 0.98 }} className="bg-slate-900/60 rounded-[3rem] p-8 border border-white/5 relative overflow-hidden group backdrop-blur-xl flex flex-col justify-between hover:bg-slate-800/80 transition-colors duration-500">
               <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10"><LayoutTemplate className="w-7 h-7 text-cyan-400" /></div>
               <div>
                 <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Slides to Video</h3>
                 <p className="text-slate-400 font-medium leading-relaxed">Convert business pitch decks natively into dynamic tracking videos.</p>
               </div>
             </motion.div>

             <motion.div whileHover={{ scale: 0.98 }} className="bg-slate-900/60 rounded-[3rem] p-8 border border-white/5 relative overflow-hidden group backdrop-blur-xl flex flex-col justify-between hover:bg-slate-800/80 transition-colors duration-500">
               <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10"><ImageIcon className="w-7 h-7 text-pink-400" /></div>
               <div>
                 <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Image Gen</h3>
                 <p className="text-slate-400 font-medium leading-relaxed">Animate static photos with liquid physics and depth-mapping.</p>
               </div>
             </motion.div>

             <motion.div whileHover={{ scale: 0.98 }} className="md:col-span-2 bg-gradient-to-r from-slate-900/80 to-indigo-900/20 rounded-[3rem] p-8 border border-white/5 relative overflow-hidden group backdrop-blur-xl flex items-center gap-8">
               <div className="w-20 h-20 shrink-0 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 ring-1 ring-white/20"><LinkIcon className="w-10 h-10 text-white" /></div>
               <div>
                 <h3 className="text-3xl font-black text-white mb-3 tracking-tight">URL to Video</h3>
                 <p className="text-lg text-slate-300 font-medium">Drop any valid webpage URL. Our proprietary vision scraper will read the DOM layout and automatically design a fully custom video ad in 60 seconds.</p>
               </div>
             </motion.div>

          </div>
        </div>
      </div>

      {/* Advanced Capabilities (Glass Cards) */}
      <div className="w-full max-w-[1400px] px-6 py-40 flex flex-col items-center">
         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-24">
             <h2 className="text-6xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600">Production</span></h2>
         </motion.div>
         
         <div className="grid md:grid-cols-3 gap-8 w-full">
            {[
              { icon: Layers, title: "All-in-One Assets", desc: "Access millions of stock videos, and hundreds of AI voices instantly natively." },
              { icon: Video, title: "The Visual Track", desc: "Intuitively modify and drag every sound. The track stays perfectly synced with your scripts." },
              { icon: LayoutTemplate, title: "Universal Export", desc: "Export projects in 16:9, 9:16, or 1:1, ensuring perfect mathematical layouts." }
            ].map((c, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white border border-slate-200/60 p-10 rounded-[3rem] shadow-[0_20px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] transition-shadow duration-500"
              >
                 <div className="w-16 h-16 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center mb-8 shadow-lg shadow-slate-900/20"><c.icon className="w-8 h-8" /></div>
                 <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{c.title}</h3>
                 <p className="text-slate-500 font-medium text-lg leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
         </div>
      </div>
      
      {/* Massive Final CTA */}
      <div className="w-full max-w-5xl mx-auto px-6 pb-40 text-center relative">
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-500/5 pointer-events-none rounded-[5rem]" />
         <motion.h2 
           initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring" }}
           className="text-6xl md:text-8xl font-black text-slate-900 mb-10 tracking-tighter"
         >
           Ready to render?
         </motion.h2>
         <Link to="/auth" className="inline-flex bg-slate-900 text-white px-14 py-6 rounded-full text-2xl font-bold hover:bg-black hover:scale-105 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.15)] items-center gap-4 group">
            Open the Studio <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
         </Link>
      </div>

    </div>
  );
};

export default Landing;
