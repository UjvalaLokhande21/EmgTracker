import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Ambulance, 
  Hospital, 
  Activity, 
  Settings, 
  LogOut, 
  Search, 
  Bell,
  PlusCircle,
  Clock
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '../lib/utils';
import { UserRole } from '../types';

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: UserRole;
}

export const DashboardLayout = ({ children, role }: DashboardLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard />, path: `/dashboard/${role}` },
    { name: 'Emergencies', icon: <Activity />, path: `/dashboard/${role}/emergencies` },
    { name: 'Ambulance', icon: <Ambulance />, path: `/dashboard/${role}/ambulance` },
    { name: 'Hospital', icon: <Hospital />, path: `/dashboard/${role}/hospital` },
    { name: 'Status', icon: <Clock />, path: `/dashboard/${role}/status` },
  ];

  const stats = [
    { label: 'Total Emergencies', value: '1,284', icon: <Activity className="text-red-500" /> },
    { label: 'Active Ambulances', value: '42', icon: <Ambulance className="text-blue-500" /> },
    { label: 'Available Hospitals', value: '18', icon: <Hospital className="text-green-500" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      {/* Sidebar */}
      <aside className="w-72 hidden lg:flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 fixed h-full">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
            <Activity className="text-white w-6 h-6" />
          </div>
          <span className="font-black text-xl tracking-tight">GoldenHour</span>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all",
                location.pathname === item.path
                  ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              )}
            >
              {React.cloneElement(item.icon as React.ReactElement, { className: "w-5 h-5" })}
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            <Settings className="w-5 h-5" />
            Settings
          </button>
          <button 
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 flex flex-col">
        {/* Topbar */}
        <header className="h-20 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-30 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search emergencies, hospitals..."
                className="w-full pl-12 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button className="p-2 rounded-xl glass hover:bg-slate-100 dark:hover:bg-slate-800 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-red-500 p-0.5">
              <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center font-bold text-xs">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</div>
                  <div className="text-2xl font-black">{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
};
