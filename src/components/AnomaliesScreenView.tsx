import React, { useState, useMemo } from 'react';
import { WeatherData, AnomalyType } from '../types/weather';
import { WeatherAnalyzer } from '../services/weatherAnalyzer';
import { ShieldAlert, Flame, Snowflake, CloudRain, Wind, Filter } from 'lucide-react';

interface AnomaliesScreenViewProps {
  data: WeatherData[];
}

export const AnomaliesScreenView: React.FC<AnomaliesScreenViewProps> = ({ data }) => {
  const [filterType, setFilterType] = useState<AnomalyType | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');

  const anomalies = useMemo(() => {
    const list = WeatherAnalyzer.detectAnomalies(data);
    return list.filter((a) => {
      if (filterType !== 'all' && a.type !== filterType) return false;
      if (selectedYear !== 'all' && new Date(a.date).getFullYear() !== selectedYear) return false;
      return true;
    });
  }, [data, filterType, selectedYear]);

  const stats = useMemo(() => {
    const allList = WeatherAnalyzer.detectAnomalies(data);
    return {
      total: allList.length,
      heatwaves: allList.filter((a) => a.type === 'heatwave').length,
      extremeCold: allList.filter((a) => a.type === 'extreme_cold').length,
      heavyRain: allList.filter((a) => a.type === 'heavy_rain').length,
      highWind: allList.filter((a) => a.type === 'high_wind').length,
    };
  }, [data]);

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-6xl mx-auto">
      
      {/* Header */}
      <div>
        <span className="text-[10px] font-black text-rose-600 dark:text-rose-400 uppercase tracking-widest block mb-1">
          Climate Risk & Extreme Events
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Weather Anomaly Monitor
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Automated detection of heatwaves (&gt;37.5°C), cold snaps (&lt;9.5°C), and heavy downpours (&gt;40mm)
        </p>
      </div>

      {/* Stats Summary Strip - Bento Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div
          onClick={() => setFilterType('heatwave')}
          className={`p-5 rounded-3xl border cursor-pointer transition-all flex flex-col justify-between ${
            filterType === 'heatwave'
              ? 'bg-rose-500 text-white border-rose-600 shadow-lg'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-rose-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Heatwaves</span>
            <Flame className="w-4 h-4" />
          </div>
          <div className="text-3xl font-light my-1">{stats.heatwaves}</div>
          <p className="text-[10px] font-bold opacity-70 uppercase tracking-wider">&gt; 37.5°C mean temp</p>
        </div>

        <div
          onClick={() => setFilterType('heavy_rain')}
          className={`p-5 rounded-3xl border cursor-pointer transition-all flex flex-col justify-between ${
            filterType === 'heavy_rain'
              ? 'bg-blue-600 text-white border-blue-700 shadow-lg'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-blue-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Heavy Rain</span>
            <CloudRain className="w-4 h-4" />
          </div>
          <div className="text-3xl font-light my-1">{stats.heavyRain}</div>
          <p className="text-[10px] font-bold opacity-70 uppercase tracking-wider">&gt; 40mm precipitation</p>
        </div>

        <div
          onClick={() => setFilterType('extreme_cold')}
          className={`p-5 rounded-3xl border cursor-pointer transition-all flex flex-col justify-between ${
            filterType === 'extreme_cold'
              ? 'bg-cyan-600 text-white border-cyan-700 shadow-lg'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-cyan-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Cold Spells</span>
            <Snowflake className="w-4 h-4" />
          </div>
          <div className="text-3xl font-light my-1">{stats.extremeCold}</div>
          <p className="text-[10px] font-bold opacity-70 uppercase tracking-wider">&lt; 9.5°C mean temp</p>
        </div>

        <div
          onClick={() => setFilterType('high_wind')}
          className={`p-5 rounded-3xl border cursor-pointer transition-all flex flex-col justify-between ${
            filterType === 'high_wind'
              ? 'bg-teal-600 text-white border-teal-700 shadow-lg'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-teal-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Wind Gales</span>
            <Wind className="w-4 h-4" />
          </div>
          <div className="text-3xl font-light my-1">{stats.highWind}</div>
          <p className="text-[10px] font-bold opacity-70 uppercase tracking-wider">&gt; 12 km/h velocity</p>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl shadow-sm">
        <div className="flex items-center space-x-2 text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wider">
          <Filter className="w-4 h-4 text-blue-600" />
          <span>Filters:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter Pills */}
          <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                filterType === 'all' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setFilterType('heatwave')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                filterType === 'heatwave' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Heatwaves
            </button>
            <button
              onClick={() => setFilterType('heavy_rain')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                filterType === 'heavy_rain' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Heavy Rain
            </button>
          </div>

          {/* Year selector */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-extrabold rounded-xl px-3 py-2 border border-slate-200 dark:border-slate-700 outline-none"
          >
            <option value="all">All 4 Years</option>
            <option value={2020}>2020</option>
            <option value={2021}>2021</option>
            <option value={2022}>2022</option>
            <option value={2023}>2023</option>
            <option value={2024}>2024</option>
          </select>
        </div>
      </div>

      {/* Anomalies List Feed */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2">
          <span>Showing {anomalies.length} extreme events</span>
          <span>Severity score (0.0 to 1.0)</span>
        </div>

        {anomalies.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">No anomaly events match the selected criteria.</p>
          </div>
        ) : (
          anomalies.map((a) => (
            <div
              key={a.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start space-x-3.5">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 text-white font-bold shadow-sm ${
                    a.type === 'heatwave'
                      ? 'bg-rose-500'
                      : a.type === 'heavy_rain'
                      ? 'bg-blue-600'
                      : a.type === 'extreme_cold'
                      ? 'bg-cyan-600'
                      : 'bg-teal-600'
                  }`}
                >
                  {a.type === 'heatwave' && <Flame className="w-5 h-5" />}
                  {a.type === 'heavy_rain' && <CloudRain className="w-5 h-5" />}
                  {a.type === 'extreme_cold' && <Snowflake className="w-5 h-5" />}
                  {a.type === 'high_wind' && <Wind className="w-5 h-5" />}
                </div>

                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                      {a.date}
                    </span>
                    <span className="capitalize text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-md">
                      {a.type.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed font-medium">
                    {a.description}
                  </p>
                </div>
              </div>

              {/* Severity Gauge */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100 dark:border-slate-800 shrink-0">
                <span className="text-base font-black text-slate-900 dark:text-white">
                  {a.value} <span className="text-xs font-bold text-slate-400">{a.unit}</span>
                </span>

                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Severity:</span>
                  <div className="w-20 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        a.severity > 0.7 ? 'bg-rose-500' : a.severity > 0.4 ? 'bg-amber-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${Math.round(a.severity * 100)}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-extrabold text-slate-700 dark:text-slate-300">
                    {a.severity}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
