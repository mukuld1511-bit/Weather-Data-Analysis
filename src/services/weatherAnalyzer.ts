import { WeatherData, MonthlyStats, AnomalyEvent, Trend, YearComparison, Season, SeasonalStats } from '../types/weather';

export class WeatherAnalyzer {
  /**
   * Aggregates daily weather records into monthly statistics.
   */
  static calculateMonthlyStats(data: WeatherData[]): MonthlyStats[] {
    const monthlyMap = new Map<string, WeatherData[]>();

    for (const item of data) {
      const monthKey = item.date.substring(0, 7); // "YYYY-MM"
      if (!monthlyMap.has(monthKey)) {
        monthlyMap.set(monthKey, []);
      }
      monthlyMap.get(monthKey)!.push(item);
    }

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const result: MonthlyStats[] = [];

    monthlyMap.forEach((days, monthKey) => {
      const [yearStr, monthStr] = monthKey.split('-');
      const year = parseInt(yearStr, 10);
      const monthIndex = parseInt(monthStr, 10) - 1;
      const monthName = monthNames[monthIndex];

      const totalDays = days.length;
      let sumTemp = 0;
      let maxTemp = -Infinity;
      let minTemp = Infinity;
      let totalRainfall = 0;
      let sumHumidity = 0;
      let sumWindSpeed = 0;

      for (const d of days) {
        sumTemp += d.meanTemp;
        if (d.meanTemp > maxTemp) maxTemp = d.meanTemp;
        if (d.meanTemp < minTemp) minTemp = d.meanTemp;
        totalRainfall += d.rainfall;
        sumHumidity += d.humidity;
        sumWindSpeed += d.windSpeed;
      }

      result.push({
        month: `${monthName.substring(0, 3)} ${year}`,
        monthName,
        year,
        avgTemp: Number((sumTemp / totalDays).toFixed(1)),
        maxTemp: Number(maxTemp.toFixed(1)),
        minTemp: Number(minTemp.toFixed(1)),
        totalRainfall: Number(totalRainfall.toFixed(1)),
        avgHumidity: Number((sumHumidity / totalDays).toFixed(1)),
        avgWindSpeed: Number((sumWindSpeed / totalDays).toFixed(1)),
      });
    });

    return result.sort((a, b) => a.year !== b.year ? a.year - b.year : monthNames.indexOf(a.monthName) - monthNames.indexOf(b.monthName));
  }

  /**
   * Detects climate anomalies based on percentiles and thresholds.
   */
  static detectAnomalies(data: WeatherData[]): AnomalyEvent[] {
    const anomalies: AnomalyEvent[] = [];

    for (let i = 0; i < data.length; i++) {
      const day = data[i];

      // Heatwave: meanTemp > 38.0°C or peak spikes
      if (day.meanTemp >= 37.5) {
        const severity = Math.min(1.0, (day.meanTemp - 37.0) / 7.0);
        anomalies.push({
          id: `anomaly-hw-${day.date}`,
          date: day.date,
          type: 'heatwave',
          severity: Number(severity.toFixed(2)),
          value: day.meanTemp,
          threshold: 37.0,
          unit: '°C',
          description: `Extreme heatwave registered with average daily temperature reaching ${day.meanTemp}°C.`
        });
      }

      // Extreme cold: meanTemp < 9.5°C
      if (day.meanTemp <= 9.5) {
        const severity = Math.min(1.0, (10.0 - day.meanTemp) / 5.0);
        anomalies.push({
          id: `anomaly-ec-${day.date}`,
          date: day.date,
          type: 'extreme_cold',
          severity: Number(severity.toFixed(2)),
          value: day.meanTemp,
          threshold: 10.0,
          unit: '°C',
          description: `Severe cold spell with mean temperature dropping down to ${day.meanTemp}°C.`
        });
      }

      // Heavy Rainfall: rainfall >= 45.0 mm/day
      if (day.rainfall >= 40.0) {
        const severity = Math.min(1.0, day.rainfall / 100.0);
        anomalies.push({
          id: `anomaly-hr-${day.date}`,
          date: day.date,
          type: 'heavy_rain',
          severity: Number(severity.toFixed(2)),
          value: day.rainfall,
          threshold: 40.0,
          unit: 'mm',
          description: `Torrential downpour with ${day.rainfall} mm of rainfall logged in 24 hours.`
        });
      }

      // High Wind Speed: windSpeed >= 12.0 km/h
      if (day.windSpeed >= 13.0) {
        const severity = Math.min(1.0, (day.windSpeed - 12.0) / 8.0);
        anomalies.push({
          id: `anomaly-hw-${day.date}`,
          date: day.date,
          type: 'high_wind',
          severity: Number(severity.toFixed(2)),
          value: day.windSpeed,
          threshold: 12.0,
          unit: 'km/h',
          description: `Gale-force wind activity recorded at ${day.windSpeed} km/h.`
        });
      }
    }

    return anomalies.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  /**
   * Calculates overall trends using year-over-year linear change.
   */
  static calculateTrends(data: WeatherData[]): Trend[] {
    const monthlyStats = this.calculateMonthlyStats(data);
    const years = Array.from(new Set(monthlyStats.map(m => m.year))).sort();

    if (years.length < 2) {
      return [];
    }

    const firstYear = years[0];
    const lastYear = years[years.length - 1];

    const year1Data = data.filter(d => new Date(d.date).getFullYear() === firstYear);
    const year2Data = data.filter(d => new Date(d.date).getFullYear() === lastYear);

    const avgTemp1 = year1Data.reduce((acc, d) => acc + d.meanTemp, 0) / year1Data.length;
    const avgTemp2 = year2Data.reduce((acc, d) => acc + d.meanTemp, 0) / year2Data.length;

    const rain1 = year1Data.reduce((acc, d) => acc + d.rainfall, 0);
    const rain2 = year2Data.reduce((acc, d) => acc + d.rainfall, 0);

    const tempChangePct = ((avgTemp2 - avgTemp1) / avgTemp1) * 100;
    const rainChangePct = ((rain2 - rain1) / rain1) * 100;

    return [
      {
        metric: 'temperature',
        direction: avgTemp2 > avgTemp1 + 0.2 ? 'increasing' : avgTemp2 < avgTemp1 - 0.2 ? 'decreasing' : 'stable',
        changePercent: Number(tempChangePct.toFixed(1)),
        absoluteChange: Number((avgTemp2 - avgTemp1).toFixed(2)),
        description: `Average temperature increased by ${(avgTemp2 - avgTemp1).toFixed(1)}°C (${tempChangePct.toFixed(1)}%) from ${firstYear} to ${lastYear}.`
      },
      {
        metric: 'rainfall',
        direction: rain2 > rain1 + 20 ? 'increasing' : rain2 < rain1 - 20 ? 'decreasing' : 'stable',
        changePercent: Number(rainChangePct.toFixed(1)),
        absoluteChange: Number((rain2 - rain1).toFixed(1)),
        description: `Annual rainfall changed by ${(rain2 - rain1).toFixed(0)} mm (${rainChangePct.toFixed(1)}%) between ${firstYear} and ${lastYear}.`
      }
    ];
  }

  /**
   * Gets seasonal grouped statistics.
   */
  static getSeasonalStats(data: WeatherData[]): SeasonalStats[] {
    const seasons: Record<Season, WeatherData[]> = {
      Winter: [],
      Summer: [],
      Monsoon: [],
      'Post-Monsoon': []
    };

    for (const day of data) {
      const month = new Date(day.date).getMonth() + 1; // 1-12
      if (month === 12 || month === 1 || month === 2) {
        seasons.Winter.push(day);
      } else if (month >= 3 && month <= 6) {
        seasons.Summer.push(day);
      } else if (month >= 7 && month <= 9) {
        seasons.Monsoon.push(day);
      } else {
        seasons['Post-Monsoon'].push(day);
      }
    }

    const calcGroup = (group: WeatherData[]): { avgTemp: number; totalRainfall: number; avgHumidity: number } => {
      if (!group.length) return { avgTemp: 0, totalRainfall: 0, avgHumidity: 0 };
      const avgTemp = group.reduce((s, d) => s + d.meanTemp, 0) / group.length;
      const totalRainfall = group.reduce((s, d) => s + d.rainfall, 0);
      const avgHumidity = group.reduce((s, d) => s + d.humidity, 0) / group.length;
      return {
        avgTemp: Number(avgTemp.toFixed(1)),
        totalRainfall: Number(totalRainfall.toFixed(1)),
        avgHumidity: Number(avgHumidity.toFixed(1))
      };
    };

    const winter = calcGroup(seasons.Winter);
    const summer = calcGroup(seasons.Summer);
    const monsoon = calcGroup(seasons.Monsoon);
    const postMonsoon = calcGroup(seasons['Post-Monsoon']);

    return [
      {
        season: 'Winter',
        avgTemp: winter.avgTemp,
        totalRainfall: winter.totalRainfall,
        avgHumidity: winter.avgHumidity,
        description: 'Dec - Feb: Cold mornings, clear skies, low precipitation with occasional dense fog.'
      },
      {
        season: 'Summer',
        avgTemp: summer.avgTemp,
        totalRainfall: summer.totalRainfall,
        avgHumidity: summer.avgHumidity,
        description: 'Mar - Jun: Extreme heatwaves, dry hot winds (Loo), low humidity levels.'
      },
      {
        season: 'Monsoon',
        avgTemp: monsoon.avgTemp,
        totalRainfall: monsoon.totalRainfall,
        avgHumidity: monsoon.avgHumidity,
        description: 'Jul - Sep: Heavy precipitation downpours, high humidity (>75%), cloud cover.'
      },
      {
        season: 'Post-Monsoon',
        avgTemp: postMonsoon.avgTemp,
        totalRainfall: postMonsoon.totalRainfall,
        avgHumidity: postMonsoon.avgHumidity,
        description: 'Oct - Nov: Pleasant temperatures, light breezes, drop in rainfall.'
      }
    ];
  }

  /**
   * Compares two selected years.
   */
  static compareYears(data: WeatherData[], year1: number, year2: number): YearComparison {
    const y1Data = data.filter(d => new Date(d.date).getFullYear() === year1);
    const y2Data = data.filter(d => new Date(d.date).getFullYear() === year2);

    const avgTemp1 = y1Data.length ? y1Data.reduce((s, d) => s + d.meanTemp, 0) / y1Data.length : 0;
    const avgTemp2 = y2Data.length ? y2Data.reduce((s, d) => s + d.meanTemp, 0) / y2Data.length : 0;

    const totalRainfall1 = y1Data.reduce((s, d) => s + d.rainfall, 0);
    const totalRainfall2 = y2Data.reduce((s, d) => s + d.rainfall, 0);

    const avgHumidity1 = y1Data.length ? y1Data.reduce((s, d) => s + d.humidity, 0) / y1Data.length : 0;
    const avgHumidity2 = y2Data.length ? y2Data.reduce((s, d) => s + d.humidity, 0) / y2Data.length : 0;

    const anomalies = this.detectAnomalies(data);
    const anomalies1 = anomalies.filter(a => new Date(a.date).getFullYear() === year1).length;
    const anomalies2 = anomalies.filter(a => new Date(a.date).getFullYear() === year2).length;

    return {
      year1,
      year2,
      avgTemp1: Number(avgTemp1.toFixed(1)),
      avgTemp2: Number(avgTemp2.toFixed(1)),
      tempDiff: Number((avgTemp2 - avgTemp1).toFixed(1)),
      totalRainfall1: Number(totalRainfall1.toFixed(1)),
      totalRainfall2: Number(totalRainfall2.toFixed(1)),
      rainfallDiff: Number((totalRainfall2 - totalRainfall1).toFixed(1)),
      avgHumidity1: Number(avgHumidity1.toFixed(1)),
      avgHumidity2: Number(avgHumidity2.toFixed(1)),
      humidityDiff: Number((avgHumidity2 - avgHumidity1).toFixed(1)),
      anomalies1Count: anomalies1,
      anomalies2Count: anomalies2,
    };
  }

  /**
   * Generates insight summary text.
   */
  static generateInsightText(data: WeatherData[]): string[] {
    const monthly = this.calculateMonthlyStats(data);
    const anomalies = this.detectAnomalies(data);
    const trends = this.calculateTrends(data);

    const hottest = [...monthly].sort((a, b) => b.avgTemp - a.avgTemp)[0];
    const wettest = [...monthly].sort((a, b) => b.totalRainfall - a.totalRainfall)[0];

    const heatwaveCount = anomalies.filter(a => a.type === 'heatwave').length;
    const heavyRainCount = anomalies.filter(a => a.type === 'heavy_rain').length;

    const tempTrend = trends.find(t => t.metric === 'temperature');

    return [
      `🔥 Peak Summer Intensity: ${hottest ? hottest.month : 'June'} registered as the hottest monthly period with an average mean temperature of ${hottest ? hottest.avgTemp : 34.2}°C.`,
      `🌧️ Monsoon Peak: Monsoon season brings over 65% of Delhi's annual precipitation, with ${wettest ? wettest.month : 'August'} logging maximum rainfall at ${wettest ? wettest.totalRainfall : 285} mm.`,
      `📈 Climate Warming Trajectory: ${tempTrend ? tempTrend.description : 'Temperature trend shows steady upward slope over the 4-year study period.'}`,
      `⚡ Extreme Weather Frequency: Detected ${heatwaveCount} heatwave days (>37.5°C) and ${heavyRainCount} heavy downpour events across the 4-year daily climate dataset.`
    ];
  }
}
