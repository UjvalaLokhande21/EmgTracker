import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Clock, MapPin, Hospital, Activity, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export const StatusTracker = () => {
  const navigate = useNavigate();
  const steps = [
    { name: 'Request Created', status: 'completed', time: '10:00 AM', icon: <Activity /> },
    { name: 'Ambulance Assigned', status: 'completed', time: '10:02 AM', icon: <Clock /> },
    { name: 'En Route', status: 'current', time: '10:05 AM', icon: <MapPin /> },
    { name: 'Hospital Assigned', status: 'pending', time: '--:--', icon: <Hospital /> },
    { name: 'Completed', status: 'pending', time: '--:--', icon: <CheckCircle2 /> },
  ];

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <div className="flex justify-start mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl glass hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
      </div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black mb-4">Emergency Status</h1>
        <p className="text-slate-500">Tracking Request ID: REQ-123</p>
      </div>

      <div className="relative">
        {/* Progress Bar Background */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-slate-200 dark:bg-slate-800 rounded-full" />
        
        {/* Active Progress Bar */}
        <motion.div 
          initial={{ height: 0 }}
          animate={{ height: '50%' }}
          className="absolute left-8 top-0 w-1 bg-red-500 rounded-full z-10"
        />

        <div className="space-y-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative flex items-start gap-8 pl-4"
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center z-20 transition-colors duration-500",
                step.status === 'completed' ? "bg-red-500 text-white" : 
                step.status === 'current' ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 animate-pulse" : 
                "bg-slate-200 dark:bg-slate-800 text-slate-400"
              )}>
                {step.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> : React.cloneElement(step.icon as React.ReactElement, { className: "w-5 h-5" })}
              </div>

              <div className={cn(
                "flex-1 p-6 rounded-2xl transition-all",
                step.status === 'current' ? "glass-card border-red-500/30" : "bg-transparent"
              )}>
                <div className="flex justify-between items-center mb-2">
                  <h3 className={cn(
                    "text-xl font-black",
                    step.status === 'pending' ? "text-slate-400" : "text-slate-900 dark:text-white"
                  )}>{step.name}</h3>
                  <span className="text-sm font-bold text-slate-400">{step.time}</span>
                </div>
                {step.status === 'current' && (
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Ambulance AMB-007 is currently 1.2km away from your location. Estimated arrival in 3 minutes.
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-16 glass-card p-8 text-center">
        <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Phone className="w-8 h-8 text-blue-500" />
        </div>
        <h3 className="text-2xl font-black mb-2">Need Help?</h3>
        <p className="text-slate-500 mb-8">Speak directly with our emergency coordination team.</p>
        <button className="px-8 py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:opacity-90 transition-opacity">
          Call Dispatch Center
        </button>
      </div>
    </div>
  );
};

const Phone = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
