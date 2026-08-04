import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
  activeTab: 'dashboard' | 'trends' | 'anomalies' | 'flutter_code';
  setActiveTab: (tab: 'dashboard' | 'trends' | 'anomalies' | 'flutter_code') => void;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({ children, activeTab, setActiveTab }) => {
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="flex justify-center items-center py-6 px-2 min-h-[calc(100vh-4rem)] bg-slate-100 dark:bg-slate-950 transition-colors">
      <div className="relative w-full max-w-[400px] h-[812px] bg-slate-900 rounded-[48px] p-3 shadow-2xl ring-1 ring-slate-800/80 border-4 border-slate-700/50 flex flex-col overflow-hidden">
        
        {/* Dynamic Island / Speaker Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-50 flex items-center justify-between px-3">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-800 ring-1 ring-slate-700" />
          <div className="w-3 h-3 rounded-full bg-slate-900 ring-1 ring-teal-500/30 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-500/80 animate-pulse" />
          </div>
        </div>

        {/* Smartphone Screen Content */}
        <div className="relative w-full h-full bg-white dark:bg-slate-900 rounded-[38px] overflow-hidden flex flex-col pt-8">
          
          {/* Status Bar */}
          <div className="px-6 pb-2 flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 select-none z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur">
            <span>{currentTime}</span>
            <div className="flex items-center space-x-1.5">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4 fill-slate-800 dark:fill-slate-200" />
            </div>
          </div>

          {/* Screen Body */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {children}
          </div>

          {/* Flutter Bottom Navigation Bar */}
          <div className="bg-slate-50 dark:bg-slate-800/90 border-t border-slate-200 dark:border-slate-700/80 px-2 py-2 flex justify-around items-center z-40">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex flex-col items-center px-3 py-1 rounded-xl transition-all ${
                activeTab === 'dashboard'
                  ? 'text-teal-600 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-950/60'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="text-lg">📊</span>
              <span className="text-[10px]">Home</span>
            </button>

            <button
              onClick={() => setActiveTab('trends')}
              className={`flex flex-col items-center px-3 py-1 rounded-xl transition-all ${
                activeTab === 'trends'
                  ? 'text-teal-600 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-950/60'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="text-lg">📈</span>
              <span className="text-[10px]">Trends</span>
            </button>

            <button
              onClick={() => setActiveTab('anomalies')}
              className={`flex flex-col items-center px-3 py-1 rounded-xl transition-all ${
                activeTab === 'anomalies'
                  ? 'text-teal-600 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-950/60'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="text-lg">⚡</span>
              <span className="text-[10px]">Anomalies</span>
            </button>

            <button
              onClick={() => setActiveTab('flutter_code')}
              className={`flex flex-col items-center px-3 py-1 rounded-xl transition-all ${
                activeTab === 'flutter_code'
                  ? 'text-teal-600 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-950/60'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="text-lg">💻</span>
              <span className="text-[10px]">Code</span>
            </button>
          </div>

          {/* Gesture Pill */}
          <div className="w-full flex justify-center pb-2 bg-slate-50 dark:bg-slate-800/90 pt-1">
            <div className="w-32 h-1 bg-slate-400 dark:bg-slate-600 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
