import React, { useState } from 'react';
import { flutterCodeFiles } from '../data/flutterCodeMap';
import { Code2, Copy, Check, FileCode, Download, FolderTree } from 'lucide-react';

interface FlutterCodeViewerProps {
  onDownloadAll: () => void;
}

export const FlutterCodeViewer: React.FC<FlutterCodeViewerProps> = ({ onDownloadAll }) => {
  const [activeFileKey, setActiveFileKey] = useState<string>('weather_model');
  const [copied, setCopied] = useState<boolean>(false);

  const currentFile = flutterCodeFiles[activeFileKey] || flutterCodeFiles['weather_model'];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-6xl mx-auto">
      
      {/* Header - Bento Grid Tile */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800 text-white shadow-xl">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-extrabold tracking-widest uppercase">
              FLUTTER DELIVERABLES
            </span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              NULL-SAFE DART 3.0+
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Flutter Production Codebase
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
            6 complete Dart files + pubspec.yaml + Delhi historical weather dataset ready for Android & iOS
          </p>
        </div>

        <button
          onClick={onDownloadAll}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md uppercase tracking-wider transition-all self-start sm:self-auto shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export All Files</span>
        </button>
      </div>

      {/* Code Inspector Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        
        {/* File Directory Sidebar */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block px-2 mb-1">
            Project Structure
          </span>

          <div className="space-y-1">
            {Object.entries(flutterCodeFiles).map(([key, file]) => {
              const isActive = key === activeFileKey;
              return (
                <button
                  key={key}
                  onClick={() => setActiveFileKey(key)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-left ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center space-x-2 truncate">
                    <FileCode className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span className="truncate">{file.filename}</span>
                  </div>
                  {isActive && <span className="w-2 h-2 rounded-full bg-white shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Code View Canvas */}
        <div className="lg:col-span-3 bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden flex flex-col shadow-xl">
          
          {/* File Toolbar Header */}
          <div className="bg-slate-950 px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono font-bold text-blue-400 bg-blue-950/80 px-2.5 py-1 rounded-md border border-blue-800/50">
                {currentFile.path}
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline truncate">
                {currentFile.description}
              </span>
            </div>

            <button
              onClick={handleCopyCode}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider transition-all border border-slate-700 shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          {/* Code Body */}
          <div className="p-5 overflow-x-auto max-h-[580px] custom-scrollbar bg-slate-950">
            <pre className="font-mono text-xs leading-relaxed text-slate-200 whitespace-pre">
              <code>{currentFile.code}</code>
            </pre>
          </div>

          {/* Footer Info */}
          <div className="bg-slate-900 px-5 py-2.5 border-t border-slate-800 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Null-safe Dart 3.0+ · Material Design 3</span>
            <span>{currentFile.code.split('\n').length} lines</span>
          </div>
        </div>

      </div>

    </div>
  );
};
