import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface CountdownTimerProps {
  startTime: string;
  durationMinutes?: number;
}

export const CountdownTimer = ({ startTime, durationMinutes = 60 }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const start = new Date(startTime).getTime();
      const end = start + durationMinutes * 60 * 1000;
      const now = new Date().getTime();
      const difference = Math.max(0, Math.floor((end - now) / 1000));
      setTimeLeft(difference);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [startTime, durationMinutes]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isCritical = timeLeft < 600; // Less than 10 minutes

  return (
    <div className={cn(
      "glass-card p-6 flex items-center justify-between overflow-hidden relative",
      isCritical && "border-red-500 bg-red-500/5"
    )}>
      <div className="flex items-center gap-4 relative z-10">
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center",
          isCritical ? "bg-red-500 text-white animate-pulse" : "bg-blue-500/10 text-blue-500"
        )}>
          <Clock className="w-6 h-6" />
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-widest opacity-60">Golden Hour Timer</div>
          <div className={cn(
            "text-3xl font-black tabular-nums",
            isCritical ? "text-red-500" : "text-slate-900 dark:text-white"
          )}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isCritical && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500 text-white text-xs font-black uppercase tracking-widest"
          >
            <AlertCircle className="w-4 h-4" />
            Critical Phase
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background pulse for critical state */}
      {isCritical && (
        <motion.div
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-red-500 pointer-events-none"
        />
      )}
    </div>
  );
};
