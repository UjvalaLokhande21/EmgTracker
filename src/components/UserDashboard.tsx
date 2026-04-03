import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Ambulance, 
  Hospital, 
  Clock, 
  MapPin, 
  ChevronRight,
  AlertCircle,
  Plus,
  ArrowLeft,
  History
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { EmergencyRequest } from '../types';
import { CountdownTimer } from './CountdownTimer';
import { PriorityBadge, StatusBadge } from './Badges';
import { LoadingAmbulance } from './LoadingStates';

export const UserDashboard = () => {
  const [severity, setSeverity] = useState(50);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();
  
  const activeEmergency: EmergencyRequest = {
    id: 'REQ-123',
    patientName: 'John Doe',
    age: 45,
    injuryType: 'Chest Pain',
    severity: 85,
    priority: 'critical',
    location: '123 Main St, Central City',
    status: 'en-route',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    ambulanceId: 'AMB-007',
    hospitalId: 'HOSP-01',
    countdownStart: new Date(Date.now() - 15 * 60000).toISOString()
  };

  const history: EmergencyRequest[] = [
    {
      id: 'REQ-101',
      patientName: 'John Doe',
      age: 45,
      injuryType: 'Sprained Ankle',
      severity: 20,
      priority: 'low',
      location: 'Home',
      status: 'completed',
      timestamp: '2026-03-15T10:00:00Z'
    },
    {
      id: 'REQ-095',
      patientName: 'Jane Doe',
      age: 42,
      injuryType: 'High Fever',
      severity: 45,
      priority: 'medium',
      location: 'Home',
      status: 'completed',
      timestamp: '2026-02-10T14:30:00Z'
    }
  ];

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 3000);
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
            <h1 className="text-3xl font-black">User Dashboard</h1>
            <p className="text-slate-500">Manage your emergency requests and status.</p>
          </div>
        </div>
        <button className="px-6 py-3 rounded-xl bg-red-500 text-white font-bold flex items-center gap-2 shadow-lg shadow-red-500/20 hover:bg-red-600 transition-colors">
          <Plus className="w-5 h-5" />
          New Emergency
        </button>
      </div>

      {isSearching ? (
        <LoadingAmbulance />
      ) : (
        <>
          {/* Golden Hour Countdown */}
          {activeEmergency.countdownStart && (
            <CountdownTimer startTime={activeEmergency.countdownStart} />
          )}

          {/* Active Emergency Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 border-l-8 border-red-500"
          >
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className="px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-xs font-black uppercase tracking-widest">
                    Active Emergency
                  </div>
                  <PriorityBadge type={activeEmergency.priority} />
                  <span className="text-slate-400 text-sm font-bold">ID: {activeEmergency.id}</span>
                </div>
                <h2 className="text-4xl font-black mb-2">{activeEmergency.injuryType}</h2>
                <p className="text-slate-500 flex items-center gap-2 mb-8">
                  <MapPin className="w-4 h-4" />
                  {activeEmergency.location}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Ambulance', value: activeEmergency.ambulanceId, icon: <Ambulance className="text-blue-500" /> },
                    { label: 'Hospital', value: activeEmergency.hospitalId, icon: <Hospital className="text-red-500" /> },
                    { label: 'ETA', value: '4 mins', icon: <Clock className="text-yellow-500" /> },
                    { label: 'Status', value: <StatusBadge type={activeEmergency.status} />, icon: <Activity className="text-orange-500" /> },
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/50">
                      <div className="mb-2">{item.icon}</div>
                      <div className="text-xs font-bold text-slate-400 uppercase">{item.label}</div>
                      <div className="font-black mt-1">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full lg:w-80 space-y-6">
                <div className="p-6 rounded-2xl bg-slate-900 text-white relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="text-sm font-bold opacity-60 mb-1 uppercase">Status Progress</div>
                    <div className="text-2xl font-black mb-4">En Route</div>
                    <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '60%' }}
                        className="h-full bg-red-500"
                      />
                    </div>
                  </div>
                  <Activity className="absolute -bottom-4 -right-4 w-24 h-24 text-white/5" />
                </div>
                
                <button 
                  onClick={() => navigate('/dashboard/user/status')}
                  className="w-full py-4 rounded-2xl glass font-bold flex items-center justify-center gap-2 hover:bg-white/50 dark:hover:bg-slate-800 transition-all"
                >
                  View Live Tracker
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Booking Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-8">
            <h3 className="text-2xl font-black mb-6">Request New Ambulance</h3>
            <form onSubmit={handleRequest} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase opacity-60">Patient Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-red-500" placeholder="Full Name" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase opacity-60">Age</label>
                <input type="number" className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-red-500" placeholder="Years" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase opacity-60">Injury Type / Symptoms</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-red-500" placeholder="e.g. Severe bleeding, Chest pain" />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase opacity-60">Severity Level</label>
                <span className={cn(
                  "font-black",
                  severity > 70 ? "text-red-500" : severity > 30 ? "text-yellow-500" : "text-green-500"
                )}>{severity}%</span>
              </div>
              <input 
                type="range" 
                value={severity}
                onChange={(e) => setSeverity(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase opacity-60">Pickup Location</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="text" className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-red-500" placeholder="Current Address" />
              </div>
            </div>

            <button type="submit" className="w-full py-4 rounded-2xl bg-red-500 text-white font-bold text-lg hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20">
              Request Emergency Ambulance
            </button>
          </form>
        </div>

        {/* History Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-black flex items-center gap-3">
            <History className="w-6 h-6 text-slate-400" />
            Emergency History
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {history.map((item) => (
              <div key={item.id} className="glass-card p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-xs font-bold text-slate-400">{new Date(item.timestamp).toLocaleDateString()}</div>
                  <StatusBadge type={item.status} />
                </div>
                <h4 className="font-bold text-lg mb-1">{item.injuryType}</h4>
                <p className="text-sm text-slate-500 mb-4">{item.location}</p>
                <div className="flex items-center justify-between">
                  <PriorityBadge type={item.priority} />
                  <button className="text-xs font-bold text-blue-500 hover:underline">View Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h4 className="font-bold mb-4">Nearby Resources</h4>
            <div className="space-y-4">
              {[
                { name: 'City General Hospital', dist: '1.2 km', status: 'High Load', color: 'text-red-500' },
                { name: 'St. Mary Medical', dist: '2.5 km', status: 'Available', color: 'text-green-500' },
                { name: 'Central Clinic', dist: '3.8 km', status: 'Medium Load', color: 'text-yellow-500' },
              ].map((h, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                  <div>
                    <div className="font-bold text-sm">{h.name}</div>
                    <div className="text-xs text-slate-500">{h.dist}</div>
                  </div>
                  <div className={cn("text-[10px] font-black uppercase", h.color)}>{h.status}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 bg-blue-500/5 border-blue-500/20">
            <h4 className="font-bold mb-2">Did you know?</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              The first 60 minutes after a traumatic injury is the most critical for survival. Our system reduces routing time by an average of 12 minutes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
