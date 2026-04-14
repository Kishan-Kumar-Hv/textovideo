import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, CreditCard, Activity, Upload, Camera } from 'lucide-react';

const Profile = ({ user, tokens }) => {
  return (
    <div className="w-full max-w-4xl mx-auto py-8 lg:py-12 px-4 md:px-0">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">Account Settings</h1>
        <p className="text-muted">Manage your profile, billing, and system preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
          className="md:col-span-1 border border-border bg-surface rounded-3xl p-6 shadow-sm h-min"
        >
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4 group cursor-pointer">
              <div className="w-24 h-24 bg-gradient-to-tr from-primary to-accent rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                {user?.name?.charAt(0)}
              </div>
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
            <h2 className="text-xl font-bold text-foreground">{user?.name}</h2>
            <p className="text-muted text-sm">{user?.email}</p>
            <span className="mt-3 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold border border-primary/20">Free Member</span>
          </div>

          <div className="mt-8 space-y-4">
            <button className="flex items-center gap-3 text-sm font-medium w-full px-4 py-2 hover:bg-slate-50 text-foreground transition-colors rounded-xl">
              <User className="w-4 h-4 text-muted" /> Personal Info
            </button>
            <button className="flex items-center gap-3 text-sm font-medium w-full px-4 py-2 hover:bg-slate-50 text-foreground transition-colors rounded-xl">
              <CreditCard className="w-4 h-4 text-muted" /> Billing & Payment
            </button>
            <button className="flex items-center gap-3 text-sm font-medium w-full px-4 py-2 hover:bg-slate-50 text-foreground transition-colors rounded-xl">
              <Activity className="w-4 h-4 text-muted" /> Usage History
            </button>
          </div>
        </motion.div>

        {/* Settings Area */}
        <div className="md:col-span-2 space-y-8">
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h3 className="text-lg font-bold mb-4">Token Balance & Plan</h3>
            <div className="border border-border bg-surface rounded-3xl p-6 shadow-sm w-full relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <CreditCard className="w-32 h-32" />
              </div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 relative z-10">
                <div>
                  <p className="text-muted text-sm font-medium mb-1">Available Generation Tokens</p>
                  <div className="text-5xl font-bold text-foreground mb-4">{tokens}</div>
                  <div className="w-full bg-slate-100 h-2 rounded-full mb-2 max-w-sm">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '20%' }} />
                  </div>
                  <p className="text-xs text-muted">You have used 80% of your current plan quota.</p>
                </div>
                <button className="bg-foreground text-background hover:bg-black w-full md:w-auto px-6 py-3 rounded-xl font-medium shadow-md transition-all whitespace-nowrap">
                  Upgrade Plan
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 className="text-lg font-bold mb-4">Account Details</h3>
            <div className="border border-border bg-surface rounded-3xl p-6 shadow-sm w-full space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted font-medium mb-1 block">Full Name</label>
                  <input type="text" className="w-full border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors" defaultValue={user?.name} />
                </div>
                <div>
                  <label className="text-xs text-muted font-medium mb-1 block">Email Address</label>
                  <input type="email" readOnly className="w-full border border-border rounded-xl px-4 py-2.5 text-sm bg-slate-50 text-slate-500 outline-none" defaultValue={user?.email} />
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button className="bg-primary/10 text-primary hover:bg-primary/20 px-6 py-2.5 rounded-xl font-medium text-sm transition-all">
                  Save Changes
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
