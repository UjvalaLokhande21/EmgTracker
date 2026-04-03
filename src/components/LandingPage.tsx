import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, MapPin, Activity, Clock, Heart } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-red-500/20 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-500 text-sm font-bold mb-6">
              <Activity className="w-4 h-4" />
              Saving lives in the Golden Hour
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
              Golden Hour <br />
              <span className="text-gradient">Emergency</span> <br />
              Routing.
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-lg mb-10 leading-relaxed">
              Smart ambulance-to-hospital routing system that optimizes every second when it matters most. Real-time coordination for critical care.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="px-8 py-4 rounded-2xl bg-red-500 text-white font-bold text-lg hover:bg-red-600 transition-colors flex items-center gap-2 group shadow-lg shadow-red-500/20"
              >
                Request Emergency
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 rounded-2xl glass font-bold text-lg hover:bg-white/50 dark:hover:bg-slate-800 transition-colors"
              >
                Login Dashboard
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 glass-card p-4 aspect-square flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full bg-gradient-to-br from-blue-500/10 to-red-500/10 rounded-xl flex items-center justify-center relative"
              >
                 {/* Abstract Ambulance Illustration */}
                 <div className="relative w-64 h-32 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border-b-8 border-red-500">
                    <div className="absolute top-4 left-4 w-12 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-md" />
                    <div className="absolute top-4 right-4 w-24 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-md" />
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-4 bg-red-500 rounded-full animate-pulse" />
                    <div className="absolute -bottom-4 left-8 w-8 h-8 bg-slate-900 rounded-full" />
                    <div className="absolute -bottom-4 right-8 w-8 h-8 bg-slate-900 rounded-full" />
                 </div>
                 
                 {/* Floating UI elements */}
                 <motion.div 
                   animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
                   transition={{ duration: 3, repeat: Infinity }}
                   className="absolute top-10 right-10 glass p-3 rounded-xl shadow-lg flex items-center gap-2"
                 >
                    <Clock className="text-blue-500 w-4 h-4" />
                    <span className="text-xs font-bold">ETA: 4m</span>
                 </motion.div>
                 <motion.div 
                   animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
                   transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                   className="absolute bottom-10 left-10 glass p-3 rounded-xl shadow-lg flex items-center gap-2"
                 >
                    <Heart className="text-red-500 w-4 h-4" />
                    <span className="text-xs font-bold">BPM: 82</span>
                 </motion.div>
              </motion.div>
            </div>
            
            {/* Decorative rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-200 dark:border-slate-800 rounded-full -z-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-slate-200/50 dark:border-slate-800/50 rounded-full -z-10" />
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-4">How it Works</h2>
            <p className="text-slate-600 dark:text-slate-400">Three simple steps to save a life.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8 text-yellow-500" />,
                title: "Instant Request",
                desc: "One tap to alert the nearest emergency dispatch with your location and vitals."
              },
              {
                icon: <MapPin className="w-8 h-8 text-blue-500" />,
                title: "Smart Routing",
                desc: "AI-driven routing finds the fastest path to the best-equipped hospital."
              },
              {
                icon: <Shield className="w-8 h-8 text-red-500" />,
                title: "Coordinated Care",
                desc: "Hospitals prepare for your arrival with real-time patient data streaming."
              }
            ].map((step, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="glass-card p-10 text-center"
              >
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                Advanced Features for <br />
                <span className="text-blue-500">Modern Emergency</span> Response.
              </h2>
              <div className="space-y-6">
                {[
                  "Real-time GPS tracking for all ambulances",
                  "Hospital bed & specialist availability live feed",
                  "AI-powered traffic prediction & routing",
                  "Secure patient data transmission",
                  "Multi-role dashboard for seamless coordination"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                    <span className="font-medium text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="glass-card p-6 aspect-square flex flex-col justify-end bg-blue-500/5">
                  <span className="text-4xl font-black text-blue-500">99%</span>
                  <span className="text-sm font-bold uppercase tracking-wider opacity-60">Accuracy</span>
                </div>
                <div className="glass-card p-6 aspect-video flex flex-col justify-end bg-red-500/5">
                  <span className="text-4xl font-black text-red-500">4m</span>
                  <span className="text-sm font-bold uppercase tracking-wider opacity-60">Avg Response</span>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="glass-card p-6 aspect-video flex flex-col justify-end bg-yellow-500/5">
                  <span className="text-4xl font-black text-yellow-500">24/7</span>
                  <span className="text-sm font-bold uppercase tracking-wider opacity-60">Availability</span>
                </div>
                <div className="glass-card p-6 aspect-square flex flex-col justify-end bg-green-500/5">
                  <span className="text-4xl font-black text-green-500">5k+</span>
                  <span className="text-sm font-bold uppercase tracking-wider opacity-60">Lives Saved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Activity className="text-red-500 w-6 h-6" />
            <span className="font-bold text-xl">GoldenHour</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Contact Us</a>
          </div>
          <p className="text-sm text-slate-500">
            © 2026 GoldenHour Emergency Routing. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
