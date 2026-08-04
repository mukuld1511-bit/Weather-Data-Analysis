import React from 'react';
import { Smartphone, LayoutDashboard, TrendingUp, AlertTriangle, Code2, Moon, Sun, Download, Sparkles } from 'lucide-react';

interface HeaderProps {
  activeTab: 'dashboard' | 'trends' | 'anomalies' | 'flutter_code';
  setActiveTab: (tab: 'dashboard' | 'trends' | 'anomalies' | 'flutter_code') => void;
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  onDownloadFlutterCode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isMobileFrame,
  setIsMobileFrame,
  isDarkMode,
  setIsDarkMode,
  onDownloadFlutterCode,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand & Logo - Bento Grid Header Style */}
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 text-white w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shadow-sm tracking-tighter">
            AE
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg leading-tight tracking-tight">
                AetherSense: Climate Analysis
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 uppercase tracking-wider">
                FLUTTER READY
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Historical Dataset: 2020 — 2024 • Global Weather Index
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center space-x-1 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('trends')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'trends'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Trends & YoY</span>
          </button>

          <button
            onClick={() => setActiveTab('anomalies')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'anomalies'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Anomalies</span>
          </button>

          <button
            onClick={() => setActiveTab('flutter_code')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'flutter_code'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Flutter Code</span>
          </button>
        </nav>

        {/* Action Controls & Bento Status Pill */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="hidden lg:flex bg-white dark:bg-slate-800 px-3.5 py-1.5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-black tracking-wider text-slate-700 dark:text-slate-300 uppercase">SYSTEM STABLE</span>
          </div>

          {/* Mobile device frame toggle */}
          <button
            onClick={() => setIsMobileFrame(!isMobileFrame)}
            title={isMobileFrame ? "Switch to Wide Mode" : "Simulate Mobile Screen"}
            className={`p-2 rounded-xl border text-xs font-bold flex items-center space-x-1.5 transition-all ${
              isMobileFrame
                ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">{isMobileFrame ? "Mobile View" : "Desktop View"}</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
            title="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Download Flutter Bundle */}
          <button
            onClick={onDownloadFlutterCode}
            className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>EXPORT</span>
          </button>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-2 py-1.5">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center py-1 px-2 rounded-lg text-xs ${
            activeTab === 'dashboard' ? 'text-teal-600 dark:text-teal-400 font-bold' : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 mb-0.5" />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('trends')}
          className={`flex flex-col items-center py-1 px-2 rounded-lg text-xs ${
            activeTab === 'trends' ? 'text-teal-600 dark:text-teal-400 font-bold' : 'text-slate-500'
          }`}
        >
          <TrendingUp className="w-4 h-4 mb-0.5" />
          <span>Trends</span>
        </button>

        <button
          onClick={() => setActiveTab('anomalies')}
          className={`flex flex-col items-center py-1 px-2 rounded-lg text-xs ${
            activeTab === 'anomalies' ? 'text-teal-600 dark:text-teal-400 font-bold' : 'text-slate-500'
          }`}
        >
          <AlertTriangle className="w-4 h-4 mb-0.5" />
          <span>Anomalies</span>
        </button>

        <button
          onClick={() => setActiveTab('flutter_code')}
          className={`flex flex-col items-center py-1 px-2 rounded-lg text-xs ${
            activeTab === 'flutter_code' ? 'text-teal-600 dark:text-teal-400 font-bold' : 'text-slate-500'
          }`}
        >
          <Code2 className="w-4 h-4 mb-0.5" />
          <span>Flutter</span>
        </button>
      </div>
    </header>
  );
};
