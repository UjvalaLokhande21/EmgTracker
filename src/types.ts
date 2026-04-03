export type UserRole = 'user' | 'ambulance' | 'hospital';
export type EmergencyStatus = 'pending' | 'assigned' | 'en-route' | 'hospital-assigned' | 'completed' | 'available' | 'busy' | 'offline';
export type PriorityLevel = 'low' | 'medium' | 'critical';

export interface EmergencyRequest {
  id: string;
  patientName: string;
  age: number;
  injuryType: string;
  severity: number;
  priority: PriorityLevel;
  location: string;
  status: EmergencyStatus;
  timestamp: string;
  ambulanceId?: string;
  hospitalId?: string;
  countdownStart?: string; // For Golden Hour timer
}

export interface Hospital {
  id: string;
  name: string;
  icuBeds: number;
  ventilators: number;
  specialists: string[];
  load: number;
  location: string;
}

export interface Ambulance {
  id: string;
  number: string;
  status: 'available' | 'busy' | 'offline';
  location: string;
}
