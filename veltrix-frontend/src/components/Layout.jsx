import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Video, Coins, LogOut, Menu, X, User, Settings, CreditCard, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children, user, logout, tokens }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground relative overflow-x-hidden bg-background">
      
      {/* Absolute Ambient Background (Softer, Apple-like) */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-slate-50 to-background -z-10" />

      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-border/50 transition-all duration-300 w-full">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-16 md:h-20 flex justify-between items-center">
          
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="bg-foreground text-background p-1.5 rounded-lg group-hover:scale-105 transition-transform shadow-sm">
                <Video className="w-5 h-5" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-xl tracking-tight text-foreground hidden sm:block">
                Veltrix<span className="text-muted font-normal ml-0.5">Studio</span>
              </span>
            </Link>
            
            <nav className="hidden md:flex gap-6 items-center font-medium text-[15px] text-muted">
              {user && <Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>}
              <Link to="/studio" className="hover:text-foreground transition-colors">Create</Link>
              <Link to="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
              <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full hover:bg-slate-100 transition-colors">
                  <Coins className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">{tokens} <span className="text-xs font-normal text-muted ml-0.5">Tokens</span></span>
                </div>
                
                <div className="relative" ref={dropdownRef}>
                  <button 
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-2 p-1 pl-1.5 pr-2 hover:bg-slate-100 rounded-full transition-colors border border-transparent hover:border-slate-200"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent text-white flex items-center justify-center font-bold text-sm shadow-inner">
                      {user.name.charAt(0)}
                    </div>
                    <ChevronDown className="w-4 h-4 text-muted hidden sm:block" />
                  </button>

                  <AnimatePresence>
                    {profileDropdownOpen && (
                      <motion.div key="profile-dropdown"
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-2 w-60 bg-white rounded-2xl shadow-float border border-border overflow-hidden z-50 origin-top-right"
                      >
                        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                           <p className="font-semibold text-foreground truncate">{user.name}</p>
                           <p className="text-xs text-muted truncate">{user.email}</p>
                           
                           <div className="mt-3 flex items-center justify-between sm:hidden">
                             <span className="text-xs text-muted font-medium">Balance</span>
                             <div className="flex items-center gap-1">
                               <Coins className="w-3 h-3 text-primary" />
                               <span className="text-sm font-bold">{tokens}</span>
                             </div>
                           </div>
                        </div>
                        <div className="p-2 flex flex-col gap-1">
                          <Link to="/profile" className="flex items-center gap-3 px-3 py-2 text-sm text-foreground hover:bg-slate-50 rounded-xl transition-colors font-medium">
                            <User className="w-4 h-4 text-muted" /> Profile
                          </Link>
                          <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm text-foreground hover:bg-slate-50 rounded-xl transition-colors font-medium">
                            <Video className="w-4 h-4 text-muted" /> My Projects
                          </Link>
                          <Link to="/pricing" className="flex items-center gap-3 px-3 py-2 text-sm text-foreground hover:bg-slate-50 rounded-xl transition-colors font-medium">
                            <CreditCard className="w-4 h-4 text-muted" /> Billing & Tokens
                          </Link>
                          <button className="flex items-center gap-3 px-3 py-2 text-sm text-foreground hover:bg-slate-50 rounded-xl transition-colors font-medium text-left">
                            <Settings className="w-4 h-4 text-muted" /> Settings
                          </button>
                        </div>
                        <div className="p-2 border-t border-slate-100">
                          <button onClick={logout} className="flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium w-full text-left">
                            <LogOut className="w-4 h-4" /> Sign out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <Link to="/auth" className="hidden sm:block text-[15px] font-medium text-muted hover:text-foreground transition-colors">Log in</Link>
                <Link to="/auth" className="bg-foreground text-background px-5 py-2 rounded-full text-sm font-semibold hover:bg-black shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
                  Sign Up
                </Link>
              </>
            )}
            
            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
               {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-border overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-4">
              <Link to="/" className="text-lg font-medium text-foreground py-2 border-b border-slate-100">Home</Link>
              <Link to="/studio" className="text-lg font-medium text-foreground py-2 border-b border-slate-100">Create Video</Link>
              <Link to="/pricing" className="text-lg font-medium text-foreground py-2 border-b border-slate-100">Pricing</Link>
              <Link to="/about" className="text-lg font-medium text-foreground py-2 border-b border-slate-100">About</Link>
              {user && <Link to="/dashboard" className="text-lg font-medium text-foreground py-2 border-b border-slate-100">Dashboard</Link>}
              {!user && <Link to="/auth" className="text-lg font-medium text-primary py-2">Log in / Sign up</Link>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full mx-auto relative h-full flex flex-col">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} 
          className="h-full w-full flex-1 flex flex-col"
        >
          {children}
        </motion.div>
      </main>

      <footer className="w-full border-t border-border bg-white mt-auto">
        <div className="max-w-[1400px] mx-auto px-6 py-8 md:py-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted">
          <div className="flex items-center gap-2 font-medium text-foreground">
            <Video className="w-4 h-4" /> Veltrix Studio
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
          </div>
          <p>&copy; 2026 Veltrix Solutions. All rights reserved.</p>
        </div>
      </footer>
      
    </div>
  );
};

export default Layout;
