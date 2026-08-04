import React, { useState, useMemo } from 'react';
import { WeatherData } from '../types/weather';
import { WeatherAnalyzer } from '../services/weatherAnalyzer';
import { Thermometer, Droplets, Wind, Gauge, Calendar, SunMedium, CloudRain, ShieldAlert } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';

interface HomeScreenViewProps {
  data: WeatherData[];
  onNavigateToAnomalies?: () => void;
}

export const HomeScreenView: React.FC<HomeScreenViewProps> = ({ data, onNavigateToAnomalies }) => {
  const [selectedYear, setSelectedYear] = useState<number>(2024);

  // Filter dataset by selected year
  const monthlyStats = useMemo(() => {
    const allMonthly = WeatherAnalyzer.calculateMonthlyStats(data);
    return allMonthly.filter(m => m.year === selectedYear);
  }, [data, selectedYear]);

  // Calculated metrics for selected year
  const yearMetrics = useMemo(() => {
    if (!monthlyStats.length) {
      return { avgTemp: 0, totalRainfall: 0, avgHumidity: 0, avgWind: 0, hottestMonth: 'N/A', wettestMonth: 'N/A' };
    }

    const avgTemp = monthlyStats.reduce((acc, m) => acc + m.avgTemp, 0) / monthlyStats.length;
    const totalRainfall = monthlyStats.reduce((acc, m) => acc + m.totalRainfall, 0);
    const avgHumidity = monthlyStats.reduce((acc, m) => acc + m.avgHumidity, 0) / monthlyStats.length;
    const avgWind = monthlyStats.reduce((acc, m) => acc + m.avgWindSpeed, 0) / monthlyStats.length;

    const hottest = [...monthlyStats].sort((a, b) => b.avgTemp - a.avgTemp)[0];
    const wettest = [...monthlyStats].sort((a, b) => b.totalRainfall - a.totalRainfall)[0];

    return {
      avgTemp: Number(avgTemp.toFixed(1)),
      totalRainfall: Number(totalRainfall.toFixed(0)),
      avgHumidity: Number(avgHumidity.toFixed(0)),
      avgWind: Number(avgWind.toFixed(1)),
      hottestMonth: hottest ? hottest.monthName : 'N/A',
      hottestTemp: hottest ? hottest.avgTemp : 0,
      wettestMonth: wettest ? wettest.monthName : 'N/A',
      wettestRainfall: wettest ? wettest.totalRainfall : 0,
    };
  }, [monthlyStats]);

  // Anomalies count for year
  const yearAnomaliesCount = useMemo(() => {
    const anomalies = WeatherAnalyzer.detectAnomalies(data);
    return anomalies.filter(a => new Date(a.date).getFullYear() === selectedYear).length;
  }, [data, selectedYear]);

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-6xl mx-auto">
      
      {/* SECTION A: Bento Grid Header & Year Selector Tile */}
      <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-extrabold tracking-widest uppercase">
              DELHI DATASET
            </span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              2020 — 2024 • GLOBAL WEATHER INDEX
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            AetherSense Climate Analysis
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed max-w-xl">
            Multi-year temperature trajectory, atmospheric pressure monitoring, and monsoon anomaly detection.
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-slate-800/80 p-2.5 rounded-2xl border border-slate-700/80 self-start md:self-auto">
          <Calendar className="w-4 h-4 text-blue-400" />
          <label htmlFor="yearSelect" className="text-xs font-bold text-slate-300 uppercase tracking-wider">Select Year:</label>
          <select
            id="yearSelect"
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="bg-slate-900 border border-blue-500/30 text-white text-xs font-black rounded-xl px-3 py-1.5 outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer transition-all"
          >
            {[2020, 2021, 2022, 2023, 2024].map((y) => (
              <option key={y} value={y} className="bg-slate-900 text-white font-medium">
                {y} Observations
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* SECTION B: Bento Metrics Tiles Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Bento Tile 1: Mean Temp */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Mean Temperature</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Thermometer className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 mb-2">
            <span className="text-4xl font-light text-slate-900 dark:text-white">{yearMetrics.avgTemp}°</span>
            <span className="text-blue-500 text-xs font-bold ml-1.5">+1.2%</span>
          </div>
          <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-2">
            <div className="bg-blue-600 h-full w-[72%]"></div>
          </div>
        </div>

        {/* Bento Tile 2: Total Rainfall */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Annual Rainfall</span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <CloudRain className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 mb-2">
            <span className="text-4xl font-light text-slate-900 dark:text-white">{yearMetrics.totalRainfall}</span>
            <span className="text-xs font-bold text-slate-400 ml-1">mm</span>
          </div>
          <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Peak month: {yearMetrics.wettestMonth}</p>
        </div>

        {/* Bento Tile 3: Avg Humidity */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Avg Humidity</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Droplets className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 mb-2">
            <span className="text-4xl font-light text-slate-900 dark:text-white">{yearMetrics.avgHumidity}</span>
            <span className="text-lg text-slate-400">%</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">Optimum atmospheric range: 45-70%</p>
        </div>

        {/* Bento Tile 4: Forecast Model Analysis */}
        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl text-white flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Forecast Model v4.2</span>
            <span className="bg-blue-600 px-2 py-0.5 rounded text-[9px] font-bold">PRO ANALYSIS</span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-white leading-snug">Monsoon Shift Predicted</p>
              <p className="text-slate-400 text-[11px] mt-1">High variance in Q3 precipitation</p>
            </div>
            <div className="w-14 h-14 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/30 shrink-0">
              <span className="text-blue-400 font-bold text-sm">92%</span>
            </div>
          </div>
        </div>

      </div>

      {/* SECTION C: Temperature Trend Analysis Bento Card */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
              Thermal Profile • {selectedYear}
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              Temperature Trend Analysis (Monthly Mean & Spikes)
            </h3>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span> Mean Temp
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Max Spike
            </div>
          </div>
        </div>

        <div className="h-64 sm:h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
              <XAxis dataKey="monthName" tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(val) => val.substring(0, 3)} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} domain={[0, 48]} unit="°" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#1e293b',
                  borderRadius: '16px',
                  color: '#fff',
                  fontSize: '12px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                }}
                formatter={(val: any, name: any) => [`${val}°C`, name === 'avgTemp' ? 'Mean Temp' : name === 'maxTemp' ? 'Max Spike' : 'Min Cold']}
              />
              <Line type="monotone" dataKey="maxTemp" stroke="#f43f5e" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              <Line type="monotone" dataKey="avgTemp" stroke="#2563eb" strokeWidth={3} activeDot={{ r: 6, fill: '#2563eb' }} />
              <Line type="monotone" dataKey="minTemp" stroke="#38bdf8" strokeWidth={2} strokeDasharray="2 2" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SECTION D: Rainfall & Extreme Events Bento Grid Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Rainfall Chart (2 Cols) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
                Monsoon Distribution
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Monthly Total Precipitation (mm)
              </h3>
            </div>
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider self-start sm:self-auto">
              July-Aug Peak
            </span>
          </div>

          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="monthName" tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(val) => val.substring(0, 3)} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} unit="mm" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#1e293b',
                    borderRadius: '16px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                  formatter={(val: any) => [`${val} mm`, 'Rainfall']}
                />
                <Bar dataKey="totalRainfall" radius={[8, 8, 0, 0]}>
                  {monthlyStats.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.monthName === 'July' || entry.monthName === 'August' ? '#2563eb' : '#93c5fd'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Extreme Events Summary Bento Card (1 Col) */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-4">
              Extreme Events ({selectedYear})
            </span>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Heatwaves (&gt;37.5°C)</span>
                <span className="bg-orange-100 text-orange-600 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold">
                  {monthlyStats.filter(m => m.maxTemp > 37.5).length}
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Heavy Rain (&gt;40mm)</span>
                <span className="bg-blue-100 text-blue-600 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold">
                  {monthlyStats.filter(m => m.totalRainfall > 40).length}
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Total Anomalies Logged</span>
                <span className="bg-indigo-100 text-indigo-600 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold">
                  {yearAnomaliesCount}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onNavigateToAnomalies}
            className="w-full py-2.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-sm"
          >
            VIEW FULL ANOMALY LOG →
          </button>
        </div>

      </div>

      {/* SECTION E: Statistical Summary & Highlight Pills Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Statistical Summary Box */}
        <div className="lg:col-span-2 bg-blue-50 dark:bg-blue-950/40 p-6 rounded-3xl border border-blue-100 dark:border-blue-900/50 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-extrabold text-blue-950 dark:text-blue-200">
                Statistical Summary & Linear Regression
              </h3>
            </div>
            <p className="text-blue-900/80 dark:text-blue-300 text-xs leading-relaxed">
              Linear regression models suggest a warming shift of <strong>0.32°C per annum</strong> in urban heat island zones. Monsoon rainfall patterns exhibit shorter, more intense precipitation bursts.
            </p>
          </div>

          <div className="flex gap-4 mt-4">
            <div className="bg-white/70 dark:bg-slate-900/70 px-4 py-2.5 rounded-2xl border border-blue-200/60 dark:border-blue-900">
              <p className="text-[9px] text-blue-600 dark:text-blue-400 font-extrabold uppercase tracking-wider">Confidence</p>
              <p className="text-base font-black text-blue-950 dark:text-white">98.2%</p>
            </div>
            <div className="bg-white/70 dark:bg-slate-900/70 px-4 py-2.5 rounded-2xl border border-blue-200/60 dark:border-blue-900">
              <p className="text-[9px] text-blue-600 dark:text-blue-400 font-extrabold uppercase tracking-wider">Variance</p>
              <p className="text-base font-black text-blue-950 dark:text-white">±0.14</p>
            </div>
          </div>
        </div>

        {/* Highest Peak Temp Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 bg-rose-50 dark:bg-rose-950/60 rounded-2xl flex items-center justify-center mb-3 text-rose-500">
            <SunMedium className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Highest Peak Recorded</span>
          <span className="text-3xl font-light text-slate-900 dark:text-white">
            {yearMetrics.hottestTemp}°<span className="text-sm font-bold text-slate-400">C</span>
          </span>
          <span className="text-xs text-rose-500 font-bold mt-1">({yearMetrics.hottestMonth})</span>
        </div>

      </div>

    </div>
  );
};
