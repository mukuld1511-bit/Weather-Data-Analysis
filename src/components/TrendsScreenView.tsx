import React, { useState, useMemo } from 'react';
import { WeatherData } from '../types/weather';
import { WeatherAnalyzer } from '../services/weatherAnalyzer';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Lightbulb, Snowflake, Sun, CloudRain, Wind } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

interface TrendsScreenViewProps {
  data: WeatherData[];
}

export const TrendsScreenView: React.FC<TrendsScreenViewProps> = ({ data }) => {
  const [year1, setYear1] = useState<number>(2020);
  const [year2, setYear2] = useState<number>(2024);

  // Compute 4-year linear trends
  const trends = useMemo(() => WeatherAnalyzer.calculateTrends(data), [data]);

  // Compute seasonal breakdown
  const seasonalStats = useMemo(() => WeatherAnalyzer.getSeasonalStats(data), [data]);

  // Compute YoY comparison
  const comparison = useMemo(() => WeatherAnalyzer.compareYears(data, year1, year2), [data, year1, year2]);

  // Insights text list
  const insights = useMemo(() => WeatherAnalyzer.generateInsightText(data), [data]);

  // 4-Year annual temperature averages for line chart
  const annualAverages = useMemo(() => {
    const years = [2020, 2021, 2022, 2023, 2024];
    return years.map(yr => {
      const yrData = data.filter(d => new Date(d.date).getFullYear() === yr);
      const avgTemp = yrData.length ? yrData.reduce((s, d) => s + d.meanTemp, 0) / yrData.length : 0;
      const totalRain = yrData.reduce((s, d) => s + d.rainfall, 0);
      return {
        year: yr,
        avgTemp: Number(avgTemp.toFixed(2)),
        totalRain: Number(totalRain.toFixed(0)),
      };
    });
  }, [data]);

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-6xl mx-auto">
      
      {/* Title */}
      <div>
        <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-1">
          Long-Term Climate Dynamics
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Climate Trends & Year-over-Year Analysis
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Tracking thermal shift, precipitation variance, and seasonal extremes across Delhi (2020–2024)
        </p>
      </div>

      {/* SECTION A: Overall Trajectory Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trends.map((t, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {t.metric === 'temperature' ? 'Temperature Trajectory' : 'Precipitation Trajectory'}
              </span>
              <span
                className={`inline-flex items-center space-x-1 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                  t.direction === 'increasing'
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300'
                    : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300'
                }`}
              >
                {t.direction === 'increasing' ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span className="capitalize">{t.direction}</span>
              </span>
            </div>

            <div className="my-2">
              <span className="text-4xl font-light text-slate-900 dark:text-white">
                {t.metric === 'temperature' ? `+${t.absoluteChange}°C` : `${t.absoluteChange} mm`}
              </span>
              <span className="text-xs font-bold text-slate-400 ml-2">({t.changePercent}% 4-yr shift)</span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              {t.description}
            </p>
          </div>
        ))}
      </div>

      {/* SECTION B: 4-Year Annual Temperature Trend Chart */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
              Historical baseline
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              4-Year Mean Temperature Trend (°C)
            </h3>
          </div>
          <span className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
            2020 ➔ 2024
          </span>
        </div>

        <div className="h-56 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={annualAverages} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} domain={['dataMin - 0.5', 'dataMax + 0.5']} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#1e293b',
                  borderRadius: '16px',
                  color: '#fff',
                  fontSize: '12px',
                }}
                formatter={(val: any) => [`${val}°C`, 'Annual Mean Temp']}
              />
              <Line type="monotone" dataKey="avgTemp" stroke="#2563eb" strokeWidth={3} dot={{ r: 6, fill: '#2563eb' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SECTION C: Year-over-Year Comparison Selector */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
              Comparative baseline
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Year-over-Year Direct Comparison
            </h3>
          </div>

          <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <select
              value={year1}
              onChange={(e) => setYear1(Number(e.target.value))}
              className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-black rounded-xl px-3 py-1.5 outline-none"
            >
              {[2020, 2021, 2022, 2023, 2024].map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase px-1">VS</span>
            <select
              value={year2}
              onChange={(e) => setYear2(Number(e.target.value))}
              className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-black rounded-xl px-3 py-1.5 outline-none"
            >
              {[2020, 2021, 2022, 2023, 2024].map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparison Table Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mean Temperature</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-sm font-bold text-slate-500">{comparison.avgTemp1}°C</span>
              <span className="text-xs text-slate-400 font-bold">➔</span>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">{comparison.avgTemp2}°C</span>
            </div>
            <div className={`text-[11px] font-extrabold mt-2 ${comparison.tempDiff >= 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
              {comparison.tempDiff >= 0 ? `+${comparison.tempDiff}°C` : `${comparison.tempDiff}°C`} variance
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Annual Rainfall</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-sm font-bold text-slate-500">{comparison.totalRainfall1} mm</span>
              <span className="text-xs text-slate-400 font-bold">➔</span>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">{comparison.totalRainfall2} mm</span>
            </div>
            <div className={`text-[11px] font-extrabold mt-2 ${comparison.rainfallDiff >= 0 ? 'text-blue-600' : 'text-amber-600'}`}>
              {comparison.rainfallDiff >= 0 ? `+${comparison.rainfallDiff} mm` : `${comparison.rainfallDiff} mm`} variance
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Average Humidity</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-sm font-bold text-slate-500">{comparison.avgHumidity1}%</span>
              <span className="text-xs text-slate-400 font-bold">➔</span>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">{comparison.avgHumidity2}%</span>
            </div>
            <div className="text-[11px] font-extrabold mt-2 text-slate-500">
              {comparison.humidityDiff >= 0 ? `+${comparison.humidityDiff}%` : `${comparison.humidityDiff}%`} shift
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Anomalies Logged</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-sm font-bold text-slate-500">{comparison.anomalies1Count}</span>
              <span className="text-xs text-slate-400 font-bold">➔</span>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">{comparison.anomalies2Count}</span>
            </div>
            <div className="text-[11px] font-extrabold mt-2 text-blue-600">
              Extreme events count
            </div>
          </div>

        </div>
      </div>

      {/* SECTION D: Seasonal Trends Breakdown */}
      <div className="space-y-4">
        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
          Seasonal Climate Profiles
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {seasonalStats.map((s) => (
            <div
              key={s.season}
              className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
                    {s.season}
                  </span>
                  {s.season === 'Winter' && <Snowflake className="w-4 h-4 text-cyan-500" />}
                  {s.season === 'Summer' && <Sun className="w-4 h-4 text-amber-500" />}
                  {s.season === 'Monsoon' && <CloudRain className="w-4 h-4 text-blue-500" />}
                  {s.season === 'Post-Monsoon' && <Wind className="w-4 h-4 text-teal-500" />}
                </div>

                <div className="flex items-baseline space-x-2 my-2">
                  <span className="text-3xl font-light text-slate-900 dark:text-white">{s.avgTemp}°C</span>
                  <span className="text-xs font-bold text-slate-400 uppercase">Mean</span>
                </div>

                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  {s.totalRainfall} mm rain · {s.avgHumidity}% humidity
                </p>
              </div>

              <p className="text-[11px] text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-3 leading-relaxed font-medium">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION E: Auto-Generated Insights Box */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-black uppercase tracking-widest text-slate-300">Automated Statistical Findings</span>
          </div>
          <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-widest">
            AI AGGREGATED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {insights.map((insight, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 text-xs text-slate-200 leading-relaxed font-medium"
            >
              {insight}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
