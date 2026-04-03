import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Activity, 
  Bed, 
  Wind, 
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { cn } from '../lib/utils';
import { PriorityBadge, StatusBadge } from './Badges';
import { AssigningHospital } from './LoadingStates';

export const HospitalDashboard = () => {
  const navigate = useNavigate();
  const [isLive, setIsLive] = useState(true);
  const [isAssigning, setIsAssigning] = useState(false);
  const [incomingPatients, setIncomingPatients] = useState([
    { id: 'REQ-123', name: 'John Doe', injury: 'Chest Pain', severity: 85, priority: 'critical', eta: '3m', status: 'En Route' },
    { id: 'REQ-126', name: 'Sarah Connor', injury: 'Fracture', severity: 30, priority: 'low', eta: '12m', status: 'Assigned' },
  ]);

  const handleAcceptPatient = (id: string) => {
    setIsAssigning(true);
    toast.info('Assigning Resources', {
      description: 'Preparing ICU bed and notifying trauma team.'
    });
    setTimeout(() => {
      setIsAssigning(false);
      toast.success('Patient Accepted', {
        description: 'Trauma team is standing by.'
      });
      setIncomingPatients(prev => prev.filter(p => p.id !== id));
    }, 2500);
  };

  const stats = [
    { label: 'ICU Beds', value: '12/15', icon: <Bed className="text-blue-500" />, load: 80 },
    { label: 'Ventilators', value: '8/10', icon: <Wind className="text-red-500" />, load: 80 },
    { label: 'Specialists', value: '5 Available', icon: <Stethoscope className="text-green-500" />, load: 40 },
  ];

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
            <h1 className="text-3xl font-black">Hospital Dashboard</h1>
            <p className="text-slate-500">City General Hospital • <StatusBadge type="available" /></p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsLive(!isLive)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all",
              isLive ? "bg-green-500 text-white" : "bg-slate-200 dark:bg-slate-800 text-slate-500"
            )}
          >
            {isLive ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
            {isLive ? 'Live Updates ON' : 'Live Updates OFF'}
          </button>
          <div className="px-4 py-2 rounded-xl bg-red-500/10 text-red-500 font-bold text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            High Load Warning
          </div>
        </div>
      </div>

      {isAssigning && <AssigningHospital />}

      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                {stat.icon}
              </div>
              <span className="text-2xl font-black">{stat.value}</span>
            </div>
            <div className="text-sm font-bold text-slate-400 uppercase mb-2">{stat.label}</div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${stat.load}%` }}
                className={cn(
                  "h-full",
                  stat.load > 70 ? "bg-red-500" : "bg-blue-500"
                )}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-black">Incoming Patients</h2>
          <div className="glass-card overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4 text-xs font-black uppercase opacity-60">Patient</th>
                  <th className="px-6 py-4 text-xs font-black uppercase opacity-60">Injury</th>
                  <th className="px-6 py-4 text-xs font-black uppercase opacity-60">Severity</th>
                  <th className="px-6 py-4 text-xs font-black uppercase opacity-60">ETA</th>
                  <th className="px-6 py-4 text-xs font-black uppercase opacity-60">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {incomingPatients.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                    <td className="px-6 py-4 font-bold">{p.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{p.injury}</td>
                    <td className="px-6 py-4">
                      <PriorityBadge type={p.priority as any} />
                    </td>
                    <td className="px-6 py-4 font-bold text-blue-500">{p.eta}</td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleAcceptPatient(p.id)}
                        className="p-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-80 transition-opacity"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-xl font-black mb-6">Staff Availability</h2>
          <div className="space-y-4">
            {[
              { name: 'Dr. Sarah Smith', role: 'Cardiologist', status: 'Available' },
              { name: 'Dr. John Wilson', role: 'Trauma Surgeon', status: 'In Surgery' },
              { name: 'Dr. Emily Brown', role: 'Neurologist', status: 'Available' },
              { name: 'Dr. Robert Lee', role: 'ER Specialist', status: 'Available' },
            ].map((staff, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                <div>
                  <div className="font-bold text-sm">{staff.name}</div>
                  <div className="text-xs text-slate-500">{staff.role}</div>
                </div>
                <div className={cn(
                  "text-[10px] font-black uppercase",
                  staff.status === 'Available' ? "text-green-500" : "text-red-500"
                )}>{staff.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
