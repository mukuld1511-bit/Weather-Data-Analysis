import React, { useState, useEffect } from 'react';
import { delhiDataset, generateCSVString } from './data/delhiWeatherData';
import { flutterCodeFiles } from './data/flutterCodeMap';
import { Header } from './components/Header';
import { MobileFrame } from './components/MobileFrame';
import { HomeScreenView } from './components/HomeScreenView';
import { TrendsScreenView } from './components/TrendsScreenView';
import { AnomaliesScreenView } from './components/AnomaliesScreenView';
import { FlutterCodeViewer } from './components/FlutterCodeViewer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'trends' | 'anomalies' | 'flutter_code'>('dashboard');
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Sync dark mode class on HTML root
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Export Flutter Codebase as a single text/zip representation download
  const handleExportFlutterBundle = () => {
    let combinedBundle = `================================================================================\n`;
    combinedBundle += `FLUTTER WEATHER & CLIMATE ANALYSIS APP - COMPLETE CODEBASE\n`;
    combinedBundle += `Generated for Android + iOS (Delhi 4-Year Dataset)\n`;
    combinedBundle += `================================================================================\n\n`;

    Object.values(flutterCodeFiles).forEach((file) => {
      combinedBundle += `--------------------------------------------------------------------------------\n`;
      combinedBundle += `FILE: ${file.path}\n`;
      combinedBundle += `DESCRIPTION: ${file.description}\n`;
      combinedBundle += `--------------------------------------------------------------------------------\n\n`;
      combinedBundle += file.code;
      combinedBundle += `\n\n\n`;
    });

    const blob = new Blob([combinedBundle], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'flutter_weather_analysis_app_code.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Render the current active view component
  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <HomeScreenView
            data={delhiDataset}
            onNavigateToAnomalies={() => setActiveTab('anomalies')}
          />
        );
      case 'trends':
        return <TrendsScreenView data={delhiDataset} />;
      case 'anomalies':
        return <AnomaliesScreenView data={delhiDataset} />;
      case 'flutter_code':
        return <FlutterCodeViewer onDownloadAll={handleExportFlutterBundle} />;
      default:
        return <HomeScreenView data={delhiDataset} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors flex flex-col font-sans">
      
      {/* Top Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMobileFrame={isMobileFrame}
        setIsMobileFrame={setIsMobileFrame}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onDownloadFlutterCode={handleExportFlutterBundle}
      />

      {/* Main Content Body: Mobile Frame vs Wide Mode */}
      <main className="flex-1 py-4 sm:py-6">
        {isMobileFrame ? (
          <MobileFrame activeTab={activeTab} setActiveTab={setActiveTab}>
            {renderActiveView()}
          </MobileFrame>
        ) : (
          renderActiveView()
        )}
      </main>

      {/* Bento Grid Theme Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-4 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest gap-2">
          <div className="flex gap-6">
            <span className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Data Methodology</span>
            <span onClick={handleExportFlutterBundle} className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Export Code</span>
            <span className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Station Index</span>
          </div>
          <div>
            AETHERSENSE ENGINE • SECURE ENCRYPTED ACCESS • NODE_ID: 9X-224-DLH
          </div>
        </div>
      </footer>

    </div>
  );
}
