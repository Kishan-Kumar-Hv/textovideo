import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Clock, MoreVertical, PlayCircle, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_PROJECTS = [
  { id: 1, title: 'Startup Explainer', status: 'Completed', date: '2 hours ago', duration: '15s', thumbnail: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2000&auto=format&fit=crop' },
  { id: 2, title: 'Product Hunt Launch', status: 'Completed', date: 'Yesterday', duration: '30s', thumbnail: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2000&auto=format&fit=crop' },
  { id: 3, title: 'TikTok Ad Version A', status: 'Generating', date: 'Just now', duration: '10s', thumbnail: '' },
];

const Dashboard = ({ tokens }) => {
  return (
    <div className="py-12 w-full max-w-[1400px] mx-auto px-6">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 border-b border-border/60 pb-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-3">Workspace</h1>
          <p className="text-muted text-lg">Manage your recent renders and production assets.</p>
        </div>
        <Link to="/studio" className="bg-foreground text-background px-6 py-3 rounded-full text-[15px] font-semibold hover:bg-black transition-all shadow-md transform hover:-translate-y-0.5 flex items-center gap-2">
          <Plus className="w-5 h-5" /> New Project
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_PROJECTS.map((project, i) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group bg-surface border border-border/80 rounded-3xl overflow-hidden hover:shadow-soft hover:border-slate-300 transition-all cursor-pointer"
          >
            <div className={`h-56 w-full relative overflow-hidden ${project.status === 'Generating' ? 'bg-slate-100' : ''}`}>
              
              {project.status === 'Completed' ? (
                <>
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${project.thumbnail})` }} />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <PlayCircle className="w-16 h-16 text-white opacity-0 group-hover:opacity-100 transition-all transform scale-90 group-hover:scale-100 drop-shadow-lg" />
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                    <span className="text-primary text-sm font-semibold tracking-wide uppercase">Rendering Output</span>
                  </div>
                </div>
              )}
              
              {project.status === 'Completed' && (
                <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[11px] font-medium px-2.5 py-1 rounded-md backdrop-blur-md">
                  {project.duration}
                </div>
              )}
            </div>
            
            <div className="p-5 flex justify-between items-start bg-surface">
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-xs text-muted flex items-center gap-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5" /> {project.date}
                </p>
              </div>
              <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-muted hover:text-foreground transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Low Token Warning - Premium implementation */}
      {tokens < 50 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center shadow-sm"
        >
          <div className="mb-4 md:mb-0">
            <h4 className="text-red-900 text-lg font-semibold mb-1">Low Token Balance Notice</h4>
            <p className="text-red-700 text-sm max-w-lg">You currently have {tokens} tokens remaining. This is enough for roughly {Math.floor(tokens / 2)} seconds of video. Top up your balance to keep generating without interruption.</p>
          </div>
          <Link to="/pricing" className="bg-red-600 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-red-700 hover:shadow-lg transition-all whitespace-nowrap">
            Refill Tokens
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;
