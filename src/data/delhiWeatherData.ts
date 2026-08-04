import { WeatherData } from '../types/weather';

// Generates 4 years (2020-01-01 to 2024-12-31) of daily climate data for Delhi
function generateDelhiDataset(): WeatherData[] {
  const data: WeatherData[] = [];
  const startYear = 2020;
  const endYear = 2024;

  for (let year = startYear; year <= endYear; year++) {
    // Leap year check
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    const daysInMonths = [31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    // Climate warming offset (+0.3°C per year base trend)
    const warmingOffset = (year - 2020) * 0.35;

    let dayOfYear = 0;

    for (let m = 0; m < 12; m++) {
      const daysCount = daysInMonths[m];
      const monthNum = m + 1;

      for (let d = 1; d <= daysCount; d++) {
        dayOfYear++;
        const dateStr = `${year}-${String(monthNum).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

        // Base seasonal temperature sine wave
        // Peak temp around Day 150-170 (late May/June), lowest around Day 15 (mid January)
        const seasonalAngle = ((dayOfYear - 15) / (isLeap ? 366 : 365)) * 2 * Math.PI;
        
        // Base temp range for Delhi: Winter ~12°C, Summer ~38°C mean
        let baseTemp = 24.5 - 12.5 * Math.cos(seasonalAngle) + warmingOffset;

        // Add pseudo-random deterministic daily noise based on seed
        const seed = Math.sin(year * 1000 + monthNum * 100 + d) * 10000;
        const noise = (seed - Math.floor(seed)) - 0.5;

        let meanTemp = baseTemp + noise * 3.2;

        // Specific heatwave spikes in May/June
        if ((m === 4 || m === 5) && (d >= 10 && d <= 22) && (year === 2022 || year === 2024)) {
          meanTemp += 4.5 + Math.abs(noise) * 2;
        }

        // Cold wave in January
        if (m === 0 && d >= 5 && d <= 15 && (year === 2021 || year === 2023)) {
          meanTemp -= 4.0;
        }

        meanTemp = Number(meanTemp.toFixed(1));

        // Humidity logic: High in Monsoon (July-Sept, ~75-85%), Low in Summer (May-June, ~30-45%)
        let baseHumidity = 55;
        if (m === 6 || m === 7 || m === 8) { // Monsoon (Jul, Aug, Sep)
          baseHumidity = 78;
        } else if (m === 3 || m === 4 || m === 5) { // Pre-monsoon / Summer (Apr, May, Jun)
          baseHumidity = 38;
        } else if (m === 11 || m === 0 || m === 1) { // Winter (Dec, Jan, Feb)
          baseHumidity = 65;
        }
        let humidity = baseHumidity + noise * 12;
        humidity = Math.min(98, Math.max(20, Math.round(humidity)));

        // Wind speed: Higher in summer/monsoon (6-18 km/h), lower in winter (3-8 km/h)
        let baseWind = (m >= 3 && m <= 8) ? 9.5 : 5.0;
        let windSpeed = Number(Math.max(1.2, baseWind + noise * 3.5).toFixed(1));

        // Mean Pressure: Lower in summer/monsoon (1000-1008 hPa), higher in winter (1014-1022 hPa)
        let basePressure = 1013 - 8 * Math.cos(seasonalAngle);
        let meanPressure = Number((basePressure + noise * 2.5).toFixed(1));

        // Rainfall: Delhi gets majority rainfall in July-August monsoon (~180-320mm/month)
        let rainfall = 0;
        const rainChance = (m === 6 || m === 7) ? 0.65 : (m === 5 || m === 8) ? 0.35 : (m === 0 || m === 1) ? 0.12 : 0.05;
        
        const rainRand = Math.abs(Math.sin(seed * 2.3));
        if (rainRand < rainChance) {
          if (m === 6 || m === 7) {
            // Monsoon downpours
            rainfall = Math.pow(rainRand / rainChance, 2) * 65 + noise * 10;
            if (rainRand < 0.05) rainfall += 45; // Extreme heavy rain day
          } else {
            rainfall = Math.pow(rainRand / rainChance, 2) * 18;
          }
        }
        rainfall = Number(Math.max(0, rainfall).toFixed(1));

        data.push({
          date: dateStr,
          meanTemp,
          humidity,
          windSpeed,
          meanPressure,
          rainfall,
        });
      }
    }
  }

  return data;
}

export const delhiDataset: WeatherData[] = generateDelhiDataset();

// Helper to generate CSV string for export/download
export function generateCSVString(data: WeatherData[]): string {
  const header = 'date,meantemp,humidity,wind_speed,meanpressure,rainfall\n';
  const rows = data.map(d => `${d.date},${d.meanTemp},${d.humidity},${d.windSpeed},${d.meanPressure},${d.rainfall}`).join('\n');
  return header + rows;
}
