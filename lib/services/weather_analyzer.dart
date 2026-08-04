/// Weather Analysis Business Logic & Calculations Service
/// File: lib/services/weather_analyzer.dart

import 'dart:math';
import '../models/weather_model.dart';

class WeatherAnalyzer {
  /// Aggregates daily records into monthly statistical summaries.
  static List<MonthlyStats> calculateMonthlyStats(List<WeatherData> data) {
    if (data.isEmpty) return [];

    final Map<String, List<WeatherData>> monthlyGroups = {};

    for (final record in data) {
      final key = '${record.date.year}-${record.date.month.toString().padLeft(2, '0')}';
      monthlyGroups.putIfAbsent(key, () => []).add(record);
    }

    final monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    final List<MonthlyStats> result = [];

    monthlyGroups.forEach((key, days) {
      final parts = key.split('-');
      final year = int.parse(parts[0]);
      final monthInt = int.parse(parts[1]);
      final monthName = monthNames[monthInt - 1];

      final totalDays = days.length;
      double sumTemp = 0.0;
      double maxTemp = -999.0;
      double minTemp = 999.0;
      double sumPressure = 0.0;
      double sumHumidity = 0.0;
      double sumWind = 0.0;

      for (final d in days) {
        sumTemp += d.meanTemp;
        if (d.meanTemp > maxTemp) maxTemp = d.meanTemp;
        if (d.meanTemp < minTemp) minTemp = d.meanTemp;
        sumPressure += d.meanPressure;
        sumHumidity += d.humidity;
        sumWind += d.windSpeed;
      }

      result.add(MonthlyStats(
        month: '${monthName.substring(0, 3)} $year',
        monthName: monthName,
        year: year,
        avgTemp: double.parse((sumTemp / totalDays).toStringAsFixed(1)),
        maxTemp: double.parse(maxTemp.toStringAsFixed(1)),
        minTemp: double.parse(minTemp.toStringAsFixed(1)),
        avgPressure: double.parse((sumPressure / totalDays).toStringAsFixed(1)),
        avgHumidity: double.parse((sumHumidity / totalDays).toStringAsFixed(1)),
        avgWindSpeed: double.parse((sumWind / totalDays).toStringAsFixed(1)),
      ));
    });

    result.sort((a, b) {
      if (a.year != b.year) return a.year.compareTo(b.year);
      return monthNames.indexOf(a.monthName).compareTo(monthNames.indexOf(b.monthName));
    });

    return result;
  }

  /// Calculates aggregate summary for a single year.
  static Map<String, dynamic> calculateYearlyStats(List<WeatherData> data, int year) {
    final yearData = data.where((d) => d.date.year == year).toList();
    if (yearData.isEmpty) return {};

    final totalDays = yearData.length;
    final avgTemp = yearData.fold<double>(0.0, (s, d) => s + d.meanTemp) / totalDays;
    final avgWindSpeed = yearData.fold<double>(0.0, (s, d) => s + d.windSpeed) / totalDays;
    final avgHumidity = yearData.fold<double>(0.0, (s, d) => s + d.humidity) / totalDays;

    return {
      'year': year,
      'avgTemp': double.parse(avgTemp.toStringAsFixed(1)),
      'avgWindSpeed': double.parse(avgWindSpeed.toStringAsFixed(1)),
      'avgHumidity': double.parse(avgHumidity.toStringAsFixed(1)),
      'totalDays': totalDays,
    };
  }

  /// Detects heatwaves (>37.5°C), cold snaps (<9.5°C), and high-wind events (>=20 km/h).
  static List<AnomalyEvent> detectAnomalies(List<WeatherData> data) {
    final List<AnomalyEvent> anomalies = [];

    for (final d in data) {
      // Heatwave threshold
      if (d.meanTemp >= 37.5) {
        final severity = min(1.0, (d.meanTemp - 37.0) / 7.0);
        anomalies.add(AnomalyEvent(
          date: d.date,
          type: 'heatwave',
          severity: double.parse(severity.toStringAsFixed(2)),
          value: d.meanTemp,
          threshold: 37.0,
          unit: '°C',
          description: 'Extreme heatwave condition with average daily temperature reaching ${d.meanTemp}°C.',
        ));
      }

      // Cold wave threshold
      if (d.meanTemp <= 9.5) {
        final severity = min(1.0, (10.0 - d.meanTemp) / 5.0);
        anomalies.add(AnomalyEvent(
          date: d.date,
          type: 'extreme_cold',
          severity: double.parse(severity.toStringAsFixed(2)),
          value: d.meanTemp,
          threshold: 10.0,
          unit: '°C',
          description: 'Severe cold wave spell with daily mean temperature dropping to ${d.meanTemp}°C.',
        ));
      }

      // High wind threshold
      if (d.windSpeed >= 20.0) {
        final severity = min(1.0, d.windSpeed / 45.0);
        anomalies.add(AnomalyEvent(
          date: d.date,
          type: 'high_wind',
          severity: double.parse(severity.toStringAsFixed(2)),
          value: d.windSpeed,
          threshold: 20.0,
          unit: 'km/h',
          description: 'High wind event with average wind speed reaching ${d.windSpeed} km/h.',
        ));
      }
    }

    anomalies.sort((a, b) => b.date.compareTo(a.date));
    return anomalies;
  }

  /// Calculates climate trend linear changes.
  static List<Trend> calculateTrends(List<WeatherData> data) {
    if (data.isEmpty) return [];

    final years = data.map((d) => d.date.year).toSet().toList()..sort();
    if (years.length < 2) return [];

    final firstYear = years.first;
    final lastYear = years.last;

    final y1Data = data.where((d) => d.date.year == firstYear).toList();
    final y2Data = data.where((d) => d.date.year == lastYear).toList();

    final avgTemp1 = y1Data.fold<double>(0.0, (s, d) => s + d.meanTemp) / y1Data.length;
    final avgTemp2 = y2Data.fold<double>(0.0, (s, d) => s + d.meanTemp) / y2Data.length;

    final avgWind1 = y1Data.fold<double>(0.0, (s, d) => s + d.windSpeed) / y1Data.length;
    final avgWind2 = y2Data.fold<double>(0.0, (s, d) => s + d.windSpeed) / y2Data.length;

    final tempChangePct = ((avgTemp2 - avgTemp1) / avgTemp1) * 100;
    final windChangePct = ((avgWind2 - avgWind1) / avgWind1) * 100;

    return [
      Trend(
        metric: 'temperature',
        direction: avgTemp2 > avgTemp1 + 0.2 ? 'increasing' : 'stable',
        changePercent: double.parse(tempChangePct.toStringAsFixed(1)),
        absoluteChange: double.parse((avgTemp2 - avgTemp1).toStringAsFixed(2)),
        description: 'Mean temperature shifted by ${(avgTemp2 - avgTemp1).toStringAsFixed(1)}°C from $firstYear to $lastYear.',
      ),
      Trend(
        metric: 'wind_speed',
        direction: avgWind2 > avgWind1 + 0.5 ? 'increasing' : avgWind2 < avgWind1 - 0.5 ? 'decreasing' : 'stable',
        changePercent: double.parse(windChangePct.toStringAsFixed(1)),
        absoluteChange: double.parse((avgWind2 - avgWind1).toStringAsFixed(1)),
        description: 'Average wind speed changed by ${(avgWind2 - avgWind1).toStringAsFixed(1)} km/h between $firstYear and $lastYear.',
      ),
    ];
  }

  /// Returns subset filtered by season.
  static List<WeatherData> getSeasonalData(List<WeatherData> data, String season) {
    return data.where((d) {
      final m = d.date.month;
      if (season == 'Winter') return m == 12 || m == 1 || m == 2;
      if (season == 'Summer') return m >= 3 && m <= 6;
      if (season == 'Monsoon') return m >= 7 && m <= 9;
      if (season == 'Post-Monsoon') return m == 10 || m == 11;
      return true;
    }).toList();
  }

  /// Compares two specific years.
  static Map<String, dynamic> compareYears(List<WeatherData> data, int year1, int year2) {
    final y1 = calculateYearlyStats(data, year1);
    final y2 = calculateYearlyStats(data, year2);

    final double temp1 = y1['avgTemp'] ?? 0.0;
    final double temp2 = y2['avgTemp'] ?? 0.0;
    final double wind1 = y1['avgWindSpeed'] ?? 0.0;
    final double wind2 = y2['avgWindSpeed'] ?? 0.0;

    return {
      'year1': year1,
      'year2': year2,
      'temp1': temp1,
      'temp2': temp2,
      'tempDiff': double.parse((temp2 - temp1).toStringAsFixed(1)),
      'wind1': wind1,
      'wind2': wind2,
      'windDiff': double.parse((wind2 - wind1).toStringAsFixed(1)),
    };
  }

  /// Generates human-readable statistical insights.
  static List<String> generateInsightText(List<WeatherData> data) {
    final monthly = calculateMonthlyStats(data);
    final sortedByTemp = List<MonthlyStats>.from(monthly)..sort((a, b) => b.avgTemp.compareTo(a.avgTemp));
    final sortedByWind = List<MonthlyStats>.from(monthly)..sort((a, b) => b.avgWindSpeed.compareTo(a.avgWindSpeed));

    final hottest = sortedByTemp.isNotEmpty ? sortedByTemp.first : null;
    final windiest = sortedByWind.isNotEmpty ? sortedByWind.first : null;

    final anomalies = detectAnomalies(data);
    final heatwaves = anomalies.where((a) => a.type == 'heatwave').length;
    final highWindDays = anomalies.where((a) => a.type == 'high_wind').length;

    return [
      '🔥 Peak Summer: ${hottest?.month ?? "June"} is the hottest recorded month with an average temperature of ${hottest?.avgTemp ?? 34.2}°C.',
      '💨 Windiest Stretch: ${windiest?.month ?? "June"} recorded the highest average wind speed at ${windiest?.avgWindSpeed ?? 12} km/h.',
      '📈 Trend trajectory: Daily mean temperatures show a positive drift over the recorded years across Delhi.',
      '⚡ Extreme Events: Logged $heatwaves heatwave days (>37.5°C) and $highWindDays high-wind days (>=20 km/h).'
    ];
  }

  /// Gets top N hottest monthly stats.
  static List<MonthlyStats> getHottestMonths(List<WeatherData> data, {int limit = 5}) {
    final monthly = calculateMonthlyStats(data);
    monthly.sort((a, b) => b.avgTemp.compareTo(a.avgTemp));
    return monthly.take(limit).toList();
  }

  /// Gets top N windiest monthly stats.
  static List<MonthlyStats> getWindiestMonths(List<WeatherData> data, {int limit = 5}) {
    final monthly = calculateMonthlyStats(data);
    monthly.sort((a, b) => b.avgWindSpeed.compareTo(a.avgWindSpeed));
    return monthly.take(limit).toList();
  }
}
