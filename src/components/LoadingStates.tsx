import React from 'react';
import { motion } from 'motion/react';
import { Loader2, Search, Hospital, Navigation } from 'lucide-react';

export const LoadingAmbulance = () => (
  <div className="flex flex-col items-center justify-center p-12 glass-card space-y-6 text-center">
    <div className="relative">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-24 h-24 border-4 border-red-500/20 border-t-red-500 rounded-full"
      />
      <Search className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-red-500" />
    </div>
    <div>
      <h3 className="text-xl font-black">Searching for Ambulance</h3>
      <p className="text-slate-500">Locating the nearest available unit to your position...</p>
    </div>
  </div>
);

export const AssigningHospital = () => (
  <div className="flex flex-col items-center justify-center p-12 glass-card space-y-6 text-center">
    <div className="relative">
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="w-24 h-24 bg-blue-500/10 rounded-full flex items-center justify-center"
      >
        <Hospital className="w-10 h-10 text-blue-500" />
      </motion.div>
      <motion.div
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute -top-2 -right-2"
      >
        <div className="w-4 h-4 bg-green-500 rounded-full" />
      </motion.div>
    </div>
    <div>
      <h3 className="text-xl font-black">Assigning Hospital</h3>
      <p className="text-slate-500">Checking bed availability and specialist readiness...</p>
    </div>
  </div>
);

export const RouteLoading = () => (
  <div className="flex flex-col items-center justify-center p-12 glass-card space-y-6 text-center">
    <div className="relative w-full max-w-xs h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
      <motion.div
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="w-1/2 h-full bg-gradient-to-r from-transparent via-red-500 to-transparent"
      />
    </div>
    <div className="flex items-center gap-2 text-slate-500">
      <Navigation className="w-4 h-4 animate-pulse" />
      <span className="text-sm font-bold uppercase tracking-widest">Calculating Optimal Route</span>
    </div>
  </div>
);
