import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  User, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  Navigation,
  Phone,
  Hospital as HospitalIcon,
  ArrowLeft,
  Activity
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { cn } from '../lib/utils';
import { PriorityBadge, StatusBadge } from './Badges';
import { RouteLoading } from './LoadingStates';

export const AmbulanceDashboard = () => {
  const navigate = useNavigate();
  const [isRouting, setIsRouting] = useState(false);
  const [requests, setRequests] = useState([
    { id: 'REQ-123', patient: 'John Doe', severity: 85, priority: 'critical', location: '123 Main St', time: '2m ago' },
    { id: 'REQ-124', patient: 'Jane Smith', severity: 40, priority: 'medium', location: '456 Oak Ave', time: '5m ago' },
    { id: 'REQ-125', patient: 'Mike Ross', severity: 95, priority: 'critical', location: '789 Pine Rd', time: '1m ago' },
  ]);

  const handleAccept = (id: string) => {
    setIsRouting(true);
    toast.success('Emergency Request Accepted', {
      description: 'Calculating optimal route to patient location.'
    });
    setTimeout(() => {
      setIsRouting(false);
      setRequests(prev => prev.filter(r => r.id !== id));
    }, 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/')}
            className="p-2 rounded-xl glass hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-black">Ambulance Dashboard</h1>
            <p className="text-slate-500">Unit AMB-007 • <StatusBadge type="available" /></p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-500 font-bold text-sm">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Online & Ready
        </div>
      </div>

      {isRouting && <RouteLoading />}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Incoming Requests */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-black flex items-center gap-2">
            Incoming Requests
            <span className="px-2 py-0.5 rounded-md bg-red-500 text-white text-[10px] uppercase">New</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {requests.map((req, i) => (
                <motion.div
                  key={req.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card p-6 hover:border-red-500/50 transition-colors group relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <User className="w-5 h-5 text-slate-500" />
                      </div>
                      <div>
                        <div className="font-bold">{req.patient}</div>
                        <div className="text-xs text-slate-500">{req.time}</div>
                      </div>
                    </div>
                    <PriorityBadge type={req.priority as any} />
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
                    <MapPin className="w-4 h-4" />
                    {req.location}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => handleAccept(req.id)}
                      className="py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm hover:opacity-90 transition-opacity"
                    >
                      Accept
                    </button>
                    <button className="py-3 rounded-xl glass font-bold text-sm hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 border-red-500/20">
                      Reject
                    </button>
                  </div>

                  {/* Animated pulse for critical requests */}
                  {req.priority === 'critical' && (
                    <motion.div 
                      animate={{ opacity: [0, 0.1, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-red-500 pointer-events-none"
                    />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-black">Active Mission</h2>
          <div className="glass-card p-6 bg-slate-900 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Navigation className="text-blue-400 w-5 h-5" />
                  <span className="font-bold text-sm">Navigation Active</span>
                </div>
                <div className="text-xs font-bold opacity-60">ETA: 3m</div>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase opacity-60">Pickup</div>
                    <div className="font-bold">789 Pine Road, Sector 4</div>
                  </div>
                </div>
                <div className="w-0.5 h-6 bg-slate-700 ml-4" />
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center shrink-0">
                    <HospitalIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase opacity-60">Destination</div>
                    <div className="font-bold">City General Hospital</div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className="py-3 rounded-xl bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2">
                  <Phone className="w-3 h-3" /> Call Patient
                </button>
                <button className="py-3 rounded-xl bg-white text-slate-900 font-bold text-xs">
                  Arrived
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
