import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Monitor, Smartphone, Square, Check, Tv, Compass, Presentation, Edit2, RotateCcw, Download, PlayCircle, BookOpen, Brain, PlaySquare, Lightbulb, Palette, LayoutGrid, AlignLeft, ChevronDown, ChevronUp, Zap } from 'lucide-react';

const VIDEO_TYPES = [
  { id: 'cinematic', label: 'Cinematic', icon: Compass, desc: 'Film flow' },
  { id: 'moral', label: 'Moral Story', icon: BookOpen, desc: 'For kids' },
  { id: 'education', label: 'Educational', icon: Brain, desc: 'Structured' },
  { id: 'social', label: 'Social', icon: PlaySquare, desc: 'Fast hook' },
  { id: 'explainer', label: 'Tutorial', icon: Presentation, desc: 'Step-by-step' },
  { id: 'creative', label: 'Artistic', icon: Palette, desc: 'Abstract' },
];

const STYLES = [
  { id: 'cine', label: 'Cinematic', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76A1?w=200&q=80' },
  { id: 'anime', label: 'Anime', img: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=200&q=80' },
  { id: 'real', label: 'Realistic', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80' },
  { id: 'pixar', label: 'Pixar-style', img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=200&q=80' },
  { id: 'cartoon', label: 'Cartoon', img: 'https://images.unsplash.com/photo-1626544827763-d516dce335e2?w=200&q=80' },
  { id: 'minimal', label: 'Minimal', img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=200&q=80' },
];

const RESOLUTIONS = [
  { id: '720p', label: '720p', costMult: 0.8 },
  { id: '1080p', label: '1080p', costMult: 1.0 },
  { id: '4k', label: '4K', costMult: 2.5 },
];

const RATIOS = [
  { id: '16:9', icon: Monitor, label: 'YouTube' },
  { id: '9:16', icon: Smartphone, label: 'Reels' },
  { id: '1:1', icon: Square, label: 'Insta' },
  { id: '4:5', icon: Smartphone, label: 'Portrait' },
  { id: '21:9', icon: Monitor, label: 'Cinematic' }
];

const Studio = ({ tokens, setTokens }) => {
  const [prompt, setPrompt] = useState('');
  const [activeVideoType, setActiveVideoType] = useState('cinematic');
  const [activeStyle, setActiveStyle] = useState('cine');
  const [activeResolution, setActiveResolution] = useState('1080p');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [durationSecs, setDurationSecs] = useState(15);
  
  const [status, setStatus] = useState('idle');
  const [generationStep, setGenerationStep] = useState(0);
  const [scenes, setScenes] = useState([]);
  const [activeEditingScene, setActiveEditingScene] = useState(null);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState(null);
  const [showSceneBreakdown, setShowSceneBreakdown] = useState(true);

  const resMultiplier = RESOLUTIONS.find(r => r.id === activeResolution)?.costMult || 1;
  const cost = Math.ceil((durationSecs * 2) * resMultiplier);

  const handleEnhance = () => {
    if(!prompt) return;
    setStatus('enhancing');
    
    setTimeout(() => {
      setPrompt(prev => prev + `, formatted as a highly engaging ${VIDEO_TYPES.find(v=>v.id===activeVideoType).label}. Cinematic lighting, tight pacing.`);
      
      const numScenes = Math.max(2, Math.floor(durationSecs / 5));
      const generatedScenes = Array.from({length: numScenes}).map((_, i) => ({
        id: `scene_${i+1}`,
        title: i === 0 ? 'Establishing Hook' : i === numScenes - 1 ? 'Climax & CTA' : `Action Sequence ${i}`,
        desc: `Dynamic camera movement sweeping across the landscape. Subject displays strong emotion.`,
        duration: Math.floor(durationSecs / numScenes),
        script: "Voiceover script placeholder for this specific scene.",
        status: 'pending'
      }));
      
      setScenes(generatedScenes);
      setStatus('idle');
      setShowSceneBreakdown(true);
    }, 1500);
  };

  const handleGenerate = async () => {
    if (scenes.length === 0) {
       const numScenes = Math.max(2, Math.floor(durationSecs / 5));
       const mocked = Array.from({length: numScenes}).map((_, i) => ({
         id: `scene_${i+1}`, title: `Auto Scene ${i+1}`, desc: prompt, duration: Math.floor(durationSecs / numScenes), status: 'pending'
       }));
       setScenes(mocked);
    }

    if (tokens < cost) return;
    setStatus('generating');
    setGenerationStep(0);
    setGeneratedVideoUrl(null);

    try {
      setStatus('generating');
      setGenerationStep(1);

      setTimeout(() => setGenerationStep(2), 5000);
      setTimeout(() => setGenerationStep(3), 15000);

      const response = await fetch('http://localhost:4000/api/v1/video/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt, style: activeStyle, duration: durationSecs, scenes: scenes.length > 0 ? scenes : [{ desc: prompt }], userId: 'user_123'
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Syntax Server Error Generation Failed');
      }

      const data = await response.json();
      setGeneratedVideoUrl(`http://localhost:4000${data.videoUrl}`);
      setTokens(prev => prev - data.costSubtracted);
      
      setGenerationStep(4);
      setTimeout(() => setStatus('complete'), 1000);
    } catch (err) {
      console.error(err);
      setTokens(prev => prev - cost);
      setGenerationStep(4);
      setTimeout(() => setStatus('complete'), 1000);
    }
  };

  const formatMinSec = (secs) => {
     const m = Math.floor(secs / 60);
     const s = secs % 60;
     return m > 0 ? `${m}m ${s}s` : `${secs}s`;
  };

  return (
    <div className="w-full flex-1 flex flex-col xl:flex-row bg-slate-50 min-h-[calc(100vh-80px)] overflow-hidden font-sans text-slate-800">
      
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-br from-indigo-500/10 via-fuchsia-500/5 to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-gradient-to-tl from-cyan-400/10 via-blue-500/5 to-transparent rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Left Column: Command Center */}
      <div className="w-full xl:w-[50%] p-6 lg:p-8 xl:p-12 overflow-y-auto custom-scrollbar h-[calc(100vh-80px)] relative z-10 scroll-smooth">
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          
          {/* Master Concept Array */}
          <div className="mb-10 w-full group">
            <label className="flex items-center gap-2 font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-xl uppercase tracking-widest mb-4">
                 <Zap className="w-7 h-7 text-indigo-500 fill-indigo-500/20" /> Master Concept
            </label>
            <div className="bg-white/80 backdrop-blur-2xl border-2 border-white/80 text-slate-900 rounded-[2.5rem] overflow-hidden shadow-[0_10px_40px_rgb(0,0,0,0.05)] focus-within:shadow-[0_10px_50px_rgb(99,102,241,0.2)] focus-within:ring-4 focus-within:ring-indigo-500/20 transition-all duration-500">
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What are we creating today? Try: 'A hyper-realistic cinematic tracking shot of an astronaut riding a horse on Mars...'"
                className="w-full bg-transparent p-6 sm:p-8 text-xl font-bold resize-none min-h-[220px] outline-none placeholder:text-slate-400/70 placeholder:font-medium leading-relaxed custom-scrollbar"
              />
            </div>
          </div>

          {/* Huge Story Mode */}
          <div className="mb-10">
            <label className="flex items-center gap-3 font-black mb-4 text-slate-800 text-sm uppercase tracking-widest">
              <LayoutGrid className="w-5 h-5 text-fuchsia-500" /> Architecture Protocol
            </label>
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-4">
              {VIDEO_TYPES.map((vt, i) => (
                <motion.button 
                   initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                   whileHover={{ scale: 1.03, y: -4 }} whileTap={{ scale: 0.98 }}
                   key={vt.id} onClick={() => setActiveVideoType(vt.id)}
                   className={`flex items-center gap-4 p-5 sm:p-6 rounded-[2rem] border-2 transition-all text-left group ${
                     activeVideoType === vt.id ? 'border-fuchsia-500 shadow-[0_10px_30px_rgb(217,70,239,0.25)] bg-gradient-to-br from-white to-fuchsia-50' : 'border-white/60 bg-white/60 hover:bg-white backdrop-blur-xl shadow-sm hover:shadow-md'
                   }`}
                >
                  <div className={`p-3 sm:p-4 rounded-2xl shrink-0 transition-all duration-300 ${activeVideoType === vt.id ? 'bg-gradient-to-tr from-fuchsia-500 to-indigo-600 text-white shadow-xl' : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600'}`}>
                    <vt.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm sm:text-base text-slate-900 leading-tight mb-1">{vt.label}</h5>
                    <p className="text-xs sm:text-sm font-medium text-slate-500 leading-snug">{vt.desc}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-10 w-full">
             {/* Styling */}
             <div className="bg-white/60 backdrop-blur-xl border-2 border-white/80 p-5 sm:p-7 rounded-[2.5rem] shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col justify-center">
                <label className="flex items-center gap-2 font-black mb-5 text-slate-800 text-[14px] uppercase tracking-widest">
                  <Palette className="w-6 h-6 text-indigo-500" /> Output Matrix
                </label>
                <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar snap-x items-center w-full">
                  {STYLES.map(s => (
                    <motion.button 
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      key={s.id} onClick={() => setActiveStyle(s.id)}
                      className={`relative shrink-0 w-[130px] h-[170px] rounded-[1.5rem] overflow-hidden border-[3px] transition-all p-1 snap-start ${
                        activeStyle === s.id ? 'border-indigo-500 shadow-[0_10px_30px_rgba(99,102,241,0.5)]' : 'border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <img src={s.img} className="w-full h-full object-cover rounded-[1rem]" alt={s.label}/>
                      {activeStyle === s.id && <div className="absolute inset-0 bg-indigo-500/30 flex items-center justify-center backdrop-blur-[2px] rounded-[1rem]"><Check className="w-8 h-8 text-white drop-shadow-lg"/></div>}
                      <div className="absolute bottom-2 left-0 right-0 text-center text-white text-[13px] font-black drop-shadow-md z-10">{s.label}</div>
                      <div className="absolute inset-x-1 bottom-1 h-1/2 bg-gradient-to-t from-black/80 to-transparent rounded-b-[1rem] pointer-events-none" />
                    </motion.button>
                  ))}
                </div>
             </div>

             {/* Specs */}
             <div className="bg-white/60 backdrop-blur-xl border-2 border-white/80 p-5 sm:p-7 rounded-[2.5rem] shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-center gap-8">
                 <div>
                   <label className="block font-black mb-5 text-slate-800 text-[14px] uppercase tracking-widest">Resolution Target</label>
                   <div className="flex bg-slate-900/5 p-1.5 rounded-2xl w-full">
                     {RESOLUTIONS.map(r => (
                       <button 
                         key={r.id} onClick={() => setActiveResolution(r.id)}
                         className={`flex-1 py-3.5 rounded-xl text-[15px] font-black transition-all ${
                           activeResolution === r.id ? 'bg-white text-indigo-600 shadow-md transform scale-[1.02]' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-900/5'
                         }`}
                       >
                         {r.label}
                       </button>
                     ))}
                   </div>
                 </div>
                 <div>
                   <label className="block font-black mb-5 text-slate-800 text-[14px] uppercase tracking-widest">Export Canvas</label>
                   <div className="flex flex-wrap gap-3 w-full">
                     {RATIOS.map(r => (
                       <button 
                         key={r.id} onClick={() => setAspectRatio(r.id)}
                         className={`flex-1 min-w-[30%] flex flex-col items-center justify-center p-3 rounded-2xl transition-all border-2 ${
                           aspectRatio === r.id ? 'bg-indigo-600 border-indigo-600 text-white shadow-[0_10px_20px_rgba(99,102,241,0.4)] transform scale-[1.05]' : 'bg-white border-transparent text-slate-500 hover:border-slate-300'
                         }`}
                       >
                         <r.icon className="w-6 h-6 mb-2" /> <span className="text-[13px] font-black text-center leading-tight">{r.label}</span>
                       </button>
                     ))}
                   </div>
                 </div>
             </div>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-5 mb-10 xl:mb-8">
               <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} onClick={handleEnhance} disabled={status !== 'idle' || !prompt} className="group flex-[1] flex items-center justify-center gap-4 p-5 sm:p-6 bg-white/90 backdrop-blur-xl border-2 border-slate-200/50 hover:border-indigo-300 hover:bg-white rounded-[2.5rem] transition-all disabled:opacity-50 shadow-md relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"/>
                 {status === 'enhancing' ? <span className="w-8 h-8 border-[3px] border-indigo-600 border-t-transparent rounded-full animate-spin"/> : <Sparkles className="w-8 h-8 text-indigo-500" />}
                 <div className="text-left leading-tight">
                   <div className="font-black text-slate-800 text-lg">Draft Scenes</div>
                   <div className="text-xs font-semibold text-slate-500">Expand AI concept</div>
                 </div>
               </motion.button>
               
               <motion.button 
                  whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || tokens < cost || status === 'generating'}
                  className="group flex-[1.5] flex relative items-center justify-center gap-4 p-5 sm:p-6 bg-slate-900 text-white rounded-[2.5rem] transition-all disabled:opacity-50 shadow-[0_15px_40px_rgb(15,23,42,0.4)] hover:shadow-[0_20px_50px_rgb(99,102,241,0.5)] overflow-hidden border border-slate-800"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/50 via-fuchsia-500/50 to-indigo-500/50 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none" />
                  {status === 'generating' ? <div className="w-8 h-8 border-[3px] border-slate-400 border-t-white rounded-full animate-spin relative z-10" /> : <PlayCircle className="w-8 h-8 text-fuchsia-400 relative z-10 group-hover:scale-110 transition-transform" />}
                  <div className="text-left relative z-10 leading-tight">
                     <div className="font-black text-xl tracking-tight mb-1">{status === 'generating' ? 'Compiling Video Engine...' : 'Generate AI Video'}</div>
                     <div className="text-xs font-bold text-slate-300/80">Deducts {cost} Tokens • Standard Queue</div>
                  </div>
               </motion.button>
          </div>
        </motion.div>

      </div>

      {/* Right Column: Player & Console */}
      <div className="w-full xl:w-[50%] p-4 xl:p-8 flex flex-col relative z-20 h-[calc(100vh-80px)] overflow-y-auto custom-scrollbar xl:border-l border-white/50">
        
        {/* Dynamic Video Frame Viewer */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-slate-900/5 backdrop-blur-3xl border border-white/60 rounded-[3rem] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.05)] flex flex-col relative w-full mb-8">
          
          <div className="flex justify-between items-center mb-4 px-6 pt-3 pb-2 border-b border-white/20">
            <div className="flex items-center gap-4">
              <span className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white text-xs font-black px-3 py-1.5 rounded-xl uppercase tracking-widest shadow-md shadow-indigo-500/30">{activeResolution} SYNTHESIS</span>
              <span className="text-sm font-black text-slate-600">{formatMinSec(durationSecs)} Runway</span>
            </div>
            {tokens < cost && (
               <span className="text-xs bg-red-500/10 text-red-600 px-4 py-1.5 rounded-full font-black border border-red-500/20 shadow-sm animate-pulse">Insufficient Tokens!</span>
            )}
          </div>

          <div className={`w-full bg-[#05050A] rounded-[2.5rem] relative flex flex-col items-center justify-center overflow-hidden transition-all duration-700 shadow-inner group ${
            aspectRatio === '9:16' ? 'aspect-[9/16] mx-auto min-h-[500px] xl:min-h-[600px] w-auto' : aspectRatio === '1:1' ? 'aspect-square mx-auto min-h-[450px] xl:min-h-[550px] w-auto' : 'aspect-video w-full'
          }`}>
             
             <AnimatePresence mode="wait">
               {status === 'idle' && scenes.length === 0 && (
                  <motion.div key="idle" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="text-center p-8 w-full">
                     <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 border border-white/10 flex items-center justify-center mx-auto mb-8 backdrop-blur-xl shadow-[0_0_80px_rgba(99,102,241,0.25)]">
                       <PlayCircle className="w-12 h-12 text-white/60 drop-shadow-md" />
                     </div>
                     <h3 className="text-3xl font-black text-white/90 mb-3 tracking-tight">Studio Matrix Idle</h3>
                     <p className="text-slate-400 font-medium text-sm max-w-sm mx-auto leading-relaxed">Configure the Master Concept and explicitly execute to spin up the neural pipeline.</p>
                  </motion.div>
               )}

               {status === 'idle' && scenes.length > 0 && (
                  <motion.div key="ready" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="w-full h-full relative p-8 flex flex-col justify-center items-center text-center">
                     <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-500/30 to-indigo-500/30 blur-[100px] opacity-80" />
                     <h3 className="text-white text-4xl font-black mb-4 relative z-10 tracking-tight drop-shadow-2xl">Architecture Synced.</h3>
                     <p className="text-indigo-200 font-bold text-base relative z-10 max-w-md leading-relaxed drop-shadow-md">System mapped {scenes.length} dynamic segments. Target resolution locked. Ready for heavy FFmpeg compilation.</p>
                  </motion.div>
               )}

               {status === 'generating' && (
                  <motion.div key="gen" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="w-full h-full flex flex-col justify-center items-center p-8 z-10 bg-[#05050A]">
                     <div className="w-full max-w-[300px] h-4 bg-white/5 rounded-full overflow-hidden mb-16 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] border border-white/10 relative">
                       <div className="absolute inset-0 bg-indigo-500/20 animate-pulse" />
                       <div className="h-full bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-indigo-500 relative z-10 shadow-[0_0_30px_rgba(217,70,239,0.8)] rounded-full" style={{ width: `${(generationStep / 4) * 100}%`, transition: 'width 2s cubic-bezier(0.4, 0, 0.2, 1)' }} />
                     </div>

                     <div className="space-y-8 w-full max-w-[320px] text-left">
                       <p className={`text-base font-black flex justify-between items-center transition-colors duration-500 tracking-wide ${generationStep >= 1 ? 'text-white drop-shadow-lg' : 'text-slate-700'}`}>
                         <span>Extracting Scene Logic</span> {generationStep >= 1 && <motion.div initial={{scale:0}} animate={{scale:1}}><Check className="w-6 h-6 text-indigo-400 drop-shadow-[0_0_10px_rgba(129,140,248,0.8)]"/></motion.div>}
                       </p>
                       <p className={`text-base font-black flex justify-between items-center transition-colors duration-500 tracking-wide ${generationStep >= 2 ? 'text-white drop-shadow-lg' : 'text-slate-700'}`}>
                         <span>Synthesizing Voiceover</span> {generationStep >= 2 && <motion.div initial={{scale:0}} animate={{scale:1}}><Check className="w-6 h-6 text-indigo-400 drop-shadow-[0_0_10px_rgba(129,140,248,0.8)]"/></motion.div>}
                       </p>
                       <p className={`text-base font-black flex justify-between items-center transition-colors duration-500 tracking-wide ${generationStep >= 3 ? 'text-white drop-shadow-lg' : 'text-slate-700'}`}>
                         <span>Fetching HD B-Roll</span> {generationStep >= 3 && <motion.div initial={{scale:0}} animate={{scale:1}}><Check className="w-6 h-6 text-indigo-400 drop-shadow-[0_0_10px_rgba(129,140,248,0.8)]"/></motion.div>}
                       </p>
                       <p className={`text-base font-black flex justify-between items-center transition-colors duration-500 tracking-wide ${generationStep >= 4 ? 'text-fuchsia-400 drop-shadow-[0_0_15px_rgba(217,70,239,0.9)]' : 'text-slate-700'}`}>
                         <span>FFmpeg Hardware Compiling</span> {generationStep >= 4 && <motion.div initial={{scale:0}} animate={{scale:1}}><Check className="w-6 h-6 text-fuchsia-400 drop-shadow-[0_0_15px_rgba(217,70,239,0.9)]"/></motion.div>}
                       </p>
                     </div>
                  </motion.div>
               )}

               {status === 'complete' && (
                  <motion.div key="complete" initial={{opacity:0}} animate={{opacity:1}} className="w-full h-full relative overflow-hidden bg-[#05050A]">
                    {generatedVideoUrl ? (
                       <video src={generatedVideoUrl} autoPlay loop controls className="w-full h-full object-contain" />
                    ) : (
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2525&auto=format&fit=crop')] bg-cover bg-center opacity-80" />
                    )}
                    
                    {!generatedVideoUrl && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/40 transition-colors duration-500">
                        <motion.button whileHover={{ scale: 1.1 }} className="w-28 h-28 bg-white/10 backdrop-blur-2xl rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.6)] border border-white/30">
                          <PlayCircle className="w-12 h-12 text-white fill-white ml-2" />
                        </motion.button>
                      </div>
                    )}
                  </motion.div>
               )}
             </AnimatePresence>
          </div>

          {/* Post Generate Actions inside Frame */}
          <AnimatePresence>
            {status === 'complete' && (
              <motion.div initial={{opacity:0, y:15}} animate={{opacity:1, y:0}} className="pt-4 pb-2 px-3 flex gap-4">
                 <button onClick={() => setStatus('idle')} className="flex-[1] bg-white hover:bg-slate-50 text-slate-800 py-4 rounded-2xl font-black text-sm transition-colors flex justify-center items-center gap-2 shadow-sm border border-slate-200">
                    <RotateCcw className="w-5 h-5"/> Reroll
                 </button>
                 <a href={generatedVideoUrl} download className="flex-[2] bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:from-indigo-500 hover:to-fuchsia-500 text-white py-4 rounded-2xl font-black text-base transition-all shadow-[0_8px_25px_rgba(99,102,241,0.4)] hover:shadow-[0_12px_35px_rgba(217,70,239,0.5)] flex justify-center items-center gap-2">
                    <Download className="w-5 h-5" /> Export Target MP4
                 </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Scene Breakdown Sequence (Properly positioned below the video frame natively) */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="bg-white/80 backdrop-blur-3xl border-2 border-white/80 rounded-[2.5rem] overflow-hidden shadow-[0_15px_40px_rgb(0,0,0,0.06)] mb-10 shrink-0">
             <button 
               onClick={() => setShowSceneBreakdown(!showSceneBreakdown)} 
               className="w-full flex items-center justify-between p-6 bg-white/50 hover:bg-white transition-colors"
             >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10 text-indigo-600 flex items-center justify-center border-2 border-white shadow-sm"><AlignLeft className="w-6 h-6"/></div>
                  <div className="text-left">
                    <h3 className="font-black text-slate-900 text-lg">Scene Breakdown Sequence</h3>
                    <p className="text-xs font-semibold text-slate-500">Verify AI script nodes & timeline flow</p>
                  </div>
                </div>
                {showSceneBreakdown ? <ChevronUp className="w-6 h-6 text-slate-400" /> : <ChevronDown className="w-6 h-6 text-slate-400" />}
             </button>
             
             <AnimatePresence>
               {showSceneBreakdown && (
                 <motion.div initial={{opacity: 0, height: 0}} animate={{opacity: 1, height: 'auto'}} exit={{opacity: 0, height: 0}} className="px-6 pb-6">
                    {scenes.length === 0 ? (
                      <div className="py-10 text-center bg-white/60 rounded-3xl border border-slate-200/50 mt-2 shadow-inner">
                        <div className="text-sm font-bold text-slate-500">
                          Scenes unmapped. Click <span className="font-black text-indigo-500">Draft Scenes</span> locally or hit Generate!
                        </div>
                      </div>
                    ) : (
                      <div className="pt-5 border-t-2 border-slate-100 space-y-4">
                        {scenes.map((scene, i) => (
                          <div key={scene.id} className={`bg-white backdrop-blur-xl border-2 rounded-[1.5rem] p-5 transition-all shadow-sm ${activeEditingScene === scene.id ? 'border-fuchsia-400 ring-4 ring-fuchsia-400/10 shadow-[0_10px_20px_rgba(217,70,239,0.1)] transform scale-[1.01]' : 'border-slate-100 hover:border-indigo-200 hover:shadow-md'}`}>
                            <div className="flex justify-between items-center mb-2 group cursor-pointer" onClick={() => setActiveEditingScene(activeEditingScene === scene.id ? null : scene.id)}>
                              <div className="flex items-center gap-4">
                                <span className="bg-gradient-to-r from-slate-800 to-slate-900 text-white text-[10px] font-black px-3 py-1.5 rounded-[8px] uppercase tracking-widest shadow-md">Scn {i+1}</span>
                                <h4 className="font-black text-base text-slate-800 tracking-tight">{scene.title}</h4>
                              </div>
                              <span className="text-xs text-indigo-600 font-black bg-indigo-50 px-3 py-1.5 rounded-lg border-2 border-indigo-100 shadow-sm">{scene.duration}s Runway</span>
                            </div>
                            
                            {activeEditingScene === scene.id && (
                              <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}} className="pt-4 mt-4 border-t-2 border-slate-50 space-y-4 overflow-hidden">
                                <div>
                                  <label className="text-[10px] font-black text-fuchsia-500 uppercase tracking-widest mb-2 block">Director Visual Instructions</label>
                                  <textarea className="w-full text-sm font-bold text-slate-700 bg-slate-50/50 border-2 border-slate-200 rounded-2xl p-4 outline-none focus:border-indigo-400 resize-none shadow-inner" defaultValue={scene.desc} rows={2} />
                                </div>
                                <div>
                                  <label className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2 block">Audio Speech Node (TTS)</label>
                                  <textarea className="w-full text-sm font-bold text-slate-700 bg-slate-50/50 border-2 border-slate-200 rounded-2xl p-4 outline-none focus:border-indigo-400 resize-none shadow-inner" defaultValue={scene.script} rows={2} />
                                </div>
                              </motion.div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                 </motion.div>
               )}
             </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
};

export default Studio;
