export interface WeatherData {
  date: string; // ISO string YYYY-MM-DD
  meanTemp: number; // °C
  humidity: number; // %
  windSpeed: number; // km/h
  meanPressure: number; // hPa
  rainfall: number; // mm
}

export interface MonthlyStats {
  month: string; // e.g., "2020-01" or "Jan 2020"
  monthName: string; // e.g., "January"
  year: number;
  avgTemp: number;
  maxTemp: number;
  minTemp: number;
  totalRainfall: number;
  avgHumidity: number;
  avgWindSpeed: number;
}

export type AnomalyType = 'heatwave' | 'extreme_cold' | 'heavy_rain' | 'high_wind';

export interface AnomalyEvent {
  id: string;
  date: string;
  type: AnomalyType;
  severity: number; // 0.0 to 1.0
  value: number; // Actual value recorded
  threshold: number; // The threshold passed
  unit: string;
  description: string;
}

export interface Trend {
  metric: 'temperature' | 'rainfall' | 'humidity' | 'wind_speed';
  direction: 'increasing' | 'decreasing' | 'stable';
  changePercent: number;
  absoluteChange: number;
  description: string;
}

export interface YearComparison {
  year1: number;
  year2: number;
  avgTemp1: number;
  avgTemp2: number;
  tempDiff: number;
  totalRainfall1: number;
  totalRainfall2: number;
  rainfallDiff: number;
  avgHumidity1: number;
  avgHumidity2: number;
  humidityDiff: number;
  anomalies1Count: number;
  anomalies2Count: number;
}

export type Season = 'Winter' | 'Summer' | 'Monsoon' | 'Post-Monsoon';

export interface SeasonalStats {
  season: Season;
  avgTemp: number;
  totalRainfall: number;
  avgHumidity: number;
  description: string;
}
