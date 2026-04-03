import React from 'react';
import { cn } from '../lib/utils';
import { PriorityLevel, EmergencyStatus } from '../types';

interface BadgeProps {
  type: PriorityLevel | EmergencyStatus;
  className?: string;
}

export const PriorityBadge = ({ type, className }: BadgeProps) => {
  const styles = {
    low: "bg-green-500/10 text-green-500 border-green-500/20",
    medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    critical: "bg-red-500/10 text-red-500 border-red-500/20",
  };

  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
      styles[type as PriorityLevel],
      className
    )}>
      {type}
    </span>
  );
};

export const StatusBadge = ({ type, className }: BadgeProps) => {
  const styles = {
    pending: "bg-slate-500/10 text-slate-500",
    assigned: "bg-blue-500/10 text-blue-500",
    'en-route': "bg-orange-500/10 text-orange-500",
    'hospital-assigned': "bg-purple-500/10 text-purple-500",
    completed: "bg-green-500/10 text-green-500",
    available: "bg-green-500/10 text-green-500",
    busy: "bg-red-500/10 text-red-500",
    offline: "bg-slate-500/10 text-slate-500",
  };

  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
      styles[type as keyof typeof styles],
      className
    )}>
      {type.replace('-', ' ')}
    </span>
  );
};
