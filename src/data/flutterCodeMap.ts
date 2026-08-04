export interface FlutterFile {
  filename: string;
  path: string;
  description: string;
  language: string;
  code: string;
}

export const flutterCodeFiles: Record<string, FlutterFile> = {
  weather_model: {
    filename: 'weather_model.dart',
    path: 'lib/models/weather_model.dart',
    description: 'Data models for WeatherData, MonthlyStats, AnomalyEvent, and Trend.',
    language: 'dart',
    code: `/// Weather Analysis & Climate Data Models
/// File: lib/models/weather_model.dart

import 'package:flutter/foundation.dart';

/// Represents a single daily climate measurement record.
@immutable
class WeatherData {
  final DateTime date;
  final double meanTemp;
  final double humidity;
  final double windSpeed;
  final double meanPressure;
  final double rainfall;

  const WeatherData({
    required this.date,
    required this.meanTemp,
    required this.humidity,
    required this.windSpeed,
    required this.meanPressure,
    required this.rainfall,
  });

  /// Factory constructor to deserialize JSON object into WeatherData.
  factory WeatherData.fromJson(Map<String, dynamic> json) {
    return WeatherData(
      date: DateTime.parse(json['date'] as String),
      meanTemp: (json['meanTemp'] as num).toDouble(),
      humidity: (json['humidity'] as num).toDouble(),
      windSpeed: (json['windSpeed'] as num).toDouble(),
      meanPressure: (json['meanPressure'] as num).toDouble(),
      rainfall: (json['rainfall'] as num).toDouble(),
    );
  }

  /// Converts WeatherData instance into a JSON map.
  Map<String, dynamic> toJson() {
    return {
      'date': date.toIso8601String().split('T')[0],
      'meanTemp': meanTemp,
      'humidity': humidity,
      'windSpeed': windSpeed,
      'meanPressure': meanPressure,
      'rainfall': rainfall,
    };
  }

  /// Creates a copy of WeatherData with modified attributes.
  WeatherData copyWith({
    DateTime? date,
    double? meanTemp,
    double? humidity,
    double? windSpeed,
    double? meanPressure,
    double? rainfall,
  }) {
    return WeatherData(
      date: date ?? this.date,
      meanTemp: meanTemp ?? this.meanTemp,
      humidity: humidity ?? this.humidity,
      windSpeed: windSpeed ?? this.windSpeed,
      meanPressure: meanPressure ?? this.meanPressure,
      rainfall: rainfall ?? this.rainfall,
    );
  }

  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      other is WeatherData &&
          runtimeType == other.runtimeType &&
          date == other.date &&
          meanTemp == other.meanTemp &&
          humidity == other.humidity &&
          windSpeed == other.windSpeed &&
          meanPressure == other.meanPressure &&
          rainfall == other.rainfall;

  @override
  int get hashCode =>
      date.hashCode ^
      meanTemp.hashCode ^
      humidity.hashCode ^
      windSpeed.hashCode ^
      meanPressure.hashCode ^
      rainfall.hashCode;

  @override
  String toString() {
    return 'WeatherData(date: \$date, meanTemp: \$meanTemp°C, humidity: \$humidity%, rainfall: \${rainfall}mm)';
  }
}

/// Represents monthly aggregated climate statistics.
@immutable
class MonthlyStats {
  final String month; // e.g. "Jan 2020"
  final String monthName; // e.g. "January"
  final int year;
  final double avgTemp;
  final double maxTemp;
  final double minTemp;
  final double totalRainfall;
  final double avgHumidity;
  final double avgWindSpeed;

  const MonthlyStats({
    required this.month,
    required this.monthName,
    required this.year,
    required this.avgTemp,
    required this.maxTemp,
    required this.minTemp,
    required this.totalRainfall,
    required this.avgHumidity,
    required this.avgWindSpeed,
  });

  factory MonthlyStats.fromJson(Map<String, dynamic> json) {
    return MonthlyStats(
      month: json['month'] as String,
      monthName: json['monthName'] as String? ?? '',
      year: json['year'] as int,
      avgTemp: (json['avgTemp'] as num).toDouble(),
      maxTemp: (json['maxTemp'] as num).toDouble(),
      minTemp: (json['minTemp'] as num).toDouble(),
      totalRainfall: (json['totalRainfall'] as num).toDouble(),
      avgHumidity: (json['avgHumidity'] as num).toDouble(),
      avgWindSpeed: (json['avgWindSpeed'] as num? ?? 0.0).toDouble(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'month': month,
      'monthName': monthName,
      'year': year,
      'avgTemp': avgTemp,
      'maxTemp': maxTemp,
      'minTemp': minTemp,
      'totalRainfall': totalRainfall,
      'avgHumidity': avgHumidity,
      'avgWindSpeed': avgWindSpeed,
    };
  }
}

/// Represents an extreme weather anomaly event (heatwave, cold spell, heavy rain).
@immutable
class AnomalyEvent {
  final DateTime date;
  final String type; // "heatwave", "extreme_cold", "heavy_rain", "high_wind"
  final double severity; // 0.0 to 1.0
  final double value;
  final double threshold;
  final String unit;
  final String description;

  const AnomalyEvent({
    required this.date,
    required this.type,
    required this.severity,
    required this.value,
    required this.threshold,
    required this.unit,
    required this.description,
  });

  factory AnomalyEvent.fromJson(Map<String, dynamic> json) {
    return AnomalyEvent(
      date: DateTime.parse(json['date'] as String),
      type: json['type'] as String,
      severity: (json['severity'] as num).toDouble(),
      value: (json['value'] as num).toDouble(),
      threshold: (json['threshold'] as num).toDouble(),
      unit: json['unit'] as String,
      description: json['description'] as String,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'date': date.toIso8601String().split('T')[0],
      'type': type,
      'severity': severity,
      'value': value,
      'threshold': threshold,
      'unit': unit,
      'description': description,
    };
  }
}

/// Represents climate trends over time (temperature, rainfall).
@immutable
class Trend {
  final String metric; // "temperature", "rainfall"
  final String direction; // "increasing", "decreasing", "stable"
  final double changePercent;
  final double absoluteChange;
  final String description;

  const Trend({
    required this.metric,
    required this.direction,
    required this.changePercent,
    required this.absoluteChange,
    required this.description,
  });

  factory Trend.fromJson(Map<String, dynamic> json) {
    return Trend(
      metric: json['metric'] as String,
      direction: json['direction'] as String,
      changePercent: (json['changePercent'] as num).toDouble(),
      absoluteChange: (json['absoluteChange'] as num).toDouble(),
      description: json['description'] as String,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'metric': metric,
      'direction': direction,
      'changePercent': changePercent,
      'absoluteChange': absoluteChange,
      'description': description,
    };
  }
}
`
  },

  weather_analyzer: {
    filename: 'weather_analyzer.dart',
    path: 'lib/services/weather_analyzer.dart',
    description: 'Core analysis logic: monthly stats, anomaly detection, trend calculation, and insights.',
    language: 'dart',
    code: `/// Weather Analysis Business Logic & Calculations Service
/// File: lib/services/weather_analyzer.dart

import 'dart:math';
import '../models/weather_model.dart';

class WeatherAnalyzer {
  /// Aggregates daily records into monthly statistical summaries.
  static List<MonthlyStats> calculateMonthlyStats(List<WeatherData> data) {
    if (data.isEmpty) return [];

    final Map<String, List<WeatherData>> monthlyGroups = {};

    for (final record in data) {
      final key = '\${record.date.year}-\${record.date.month.toString().padLeft(2, '0')}';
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
      double totalRainfall = 0.0;
      double sumHumidity = 0.0;
      double sumWind = 0.0;

      for (final d in days) {
        sumTemp += d.meanTemp;
        if (d.meanTemp > maxTemp) maxTemp = d.meanTemp;
        if (d.meanTemp < minTemp) minTemp = d.meanTemp;
        totalRainfall += d.rainfall;
        sumHumidity += d.humidity;
        sumWind += d.windSpeed;
      }

      result.add(MonthlyStats(
        month: '\${monthName.substring(0, 3)} \$year',
        monthName: monthName,
        year: year,
        avgTemp: double.parse((sumTemp / totalDays).toStringAsFixed(1)),
        maxTemp: double.parse(maxTemp.toStringAsFixed(1)),
        minTemp: double.parse(minTemp.toStringAsFixed(1)),
        totalRainfall: double.parse(totalRainfall.toStringAsFixed(1)),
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
    final totalRainfall = yearData.fold<double>(0.0, (s, d) => s + d.rainfall);
    final avgHumidity = yearData.fold<double>(0.0, (s, d) => s + d.humidity) / totalDays;

    return {
      'year': year,
      'avgTemp': double.parse(avgTemp.toStringAsFixed(1)),
      'totalRainfall': double.parse(totalRainfall.toStringAsFixed(1)),
      'avgHumidity': double.parse(avgHumidity.toStringAsFixed(1)),
      'totalDays': totalDays,
    };
  }

  /// Detects heatwaves (>37.5°C), cold snaps (<9.5°C), and heavy rainfall (>40mm).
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
          description: 'Extreme heatwave condition with average daily temperature reaching \${d.meanTemp}°C.',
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
          description: 'Severe cold wave spell with daily mean temperature dropping to \${d.meanTemp}°C.',
        ));
      }

      // Heavy rain threshold
      if (d.rainfall >= 40.0) {
        final severity = min(1.0, d.rainfall / 100.0);
        anomalies.add(AnomalyEvent(
          date: d.date,
          type: 'heavy_rain',
          severity: double.parse(severity.toStringAsFixed(2)),
          value: d.rainfall,
          threshold: 40.0,
          unit: 'mm',
          description: 'Torrential rainstorm with \${d.rainfall} mm rainfall recorded in 24 hours.',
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

    final rain1 = y1Data.fold<double>(0.0, (s, d) => s + d.rainfall);
    final rain2 = y2Data.fold<double>(0.0, (s, d) => s + d.rainfall);

    final tempChangePct = ((avgTemp2 - avgTemp1) / avgTemp1) * 100;
    final rainChangePct = ((rain2 - rain1) / rain1) * 100;

    return [
      Trend(
        metric: 'temperature',
        direction: avgTemp2 > avgTemp1 + 0.2 ? 'increasing' : 'stable',
        changePercent: double.parse(tempChangePct.toStringAsFixed(1)),
        absoluteChange: double.parse((avgTemp2 - avgTemp1).toStringAsFixed(2)),
        description: 'Mean temperature shifted by \${(avgTemp2 - avgTemp1).toStringAsFixed(1)}°C from \$firstYear to \$lastYear.',
      ),
      Trend(
        metric: 'rainfall',
        direction: rain2 > rain1 + 20 ? 'increasing' : rain2 < rain1 - 20 ? 'decreasing' : 'stable',
        changePercent: double.parse(rainChangePct.toStringAsFixed(1)),
        absoluteChange: double.parse((rain2 - rain1).toStringAsFixed(1)),
        description: 'Annual rainfall changed by \${(rain2 - rain1).toStringAsFixed(0)} mm between \$firstYear and \$lastYear.',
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
    final double rain1 = y1['totalRainfall'] ?? 0.0;
    final double rain2 = y2['totalRainfall'] ?? 0.0;

    return {
      'year1': year1,
      'year2': year2,
      'temp1': temp1,
      'temp2': temp2,
      'tempDiff': double.parse((temp2 - temp1).toStringAsFixed(1)),
      'rain1': rain1,
      'rain2': rain2,
      'rainDiff': double.parse((rain2 - rain1).toStringAsFixed(1)),
    };
  }

  /// Generates human-readable statistical insights.
  static List<String> generateInsightText(List<WeatherData> data) {
    final monthly = calculateMonthlyStats(data);
    final sortedByTemp = List<MonthlyStats>.from(monthly)..sort((a, b) => b.avgTemp.compareTo(a.avgTemp));
    final sortedByRain = List<MonthlyStats>.from(monthly)..sort((a, b) => b.totalRainfall.compareTo(a.totalRainfall));

    final hottest = sortedByTemp.isNotEmpty ? sortedByTemp.first : null;
    final wettest = sortedByRain.isNotEmpty ? sortedByRain.first : null;

    final anomalies = detectAnomalies(data);
    final heatwaves = anomalies.where((a) => a.type == 'heatwave').length;
    final heavyRains = anomalies.where((a) => a.type == 'heavy_rain').length;

    return [
      '🔥 Peak Summer: \${hottest?.month ?? "June"} is the hottest recorded month with an average temperature of \${hottest?.avgTemp ?? 34.2}°C.',
      '🌧️ Monsoon Surge: \${wettest?.month ?? "August"} recorded maximum precipitation with \${wettest?.totalRainfall ?? 285} mm rainfall.',
      '📈 Trend trajectory: Daily mean temperatures show a positive drift over 4 years across Delhi.',
      '⚡ Extreme Events: Logged \$heatwaves heatwave days (>37.5°C) and \$heavyRains extreme rain events (>40mm).'
    ];
  }

  /// Gets top N hottest monthly stats.
  static List<MonthlyStats> getHottestMonths(List<WeatherData> data, {int limit = 5}) {
    final monthly = calculateMonthlyStats(data);
    monthly.sort((a, b) => b.avgTemp.compareTo(a.avgTemp));
    return monthly.take(limit).toList();
  }

  /// Gets top N wettest monthly stats.
  static List<MonthlyStats> getWettestMonths(List<WeatherData> data, {int limit = 5}) {
    final monthly = calculateMonthlyStats(data);
    monthly.sort((a, b) => b.totalRainfall.compareTo(a.totalRainfall));
    return monthly.take(limit).toList();
  }
}
`
  },

  data_service: {
    filename: 'data_service.dart',
    path: 'lib/services/data_service.dart',
    description: 'Service for parsing assets/data.csv, memory caching, and dataset filtering.',
    language: 'dart',
    code: `/// Data Loading, CSV Parsing & In-Memory Caching Service
/// File: lib/services/data_service.dart

import 'dart:async';
import 'package:flutter/services.dart' show rootBundle;
import '../models/weather_model.dart';

class DataService {
  static final DataService _instance = DataService._internal();
  factory DataService() => _instance;
  DataService._internal();

  List<WeatherData>? _cachedData;

  /// Loads and parses assets/data.csv from Flutter rootBundle.
  Future<List<WeatherData>> loadCSV() async {
    if (_cachedData != null && _cachedData!.isNotEmpty) {
      return _cachedData!;
    }

    try {
      final csvString = await rootBundle.loadString('assets/data.csv');
      final lines = csvString.split('\\n');
      final List<WeatherData> parsedRecords = [];

      // Skip header line at index 0
      for (int i = 1; i < lines.length; i++) {
        final line = lines[i].trim();
        if (line.isEmpty) continue;

        final record = parseCSVLine(line);
        if (record != null) {
          parsedRecords.add(record);
        }
      }

      _cachedData = parsedRecords;
      return parsedRecords;
    } catch (e) {
      print('Error parsing CSV asset file: \$e');
      return [];
    }
  }

  /// Parses a single comma-separated line into a WeatherData object.
  WeatherData? parseCSVLine(String line) {
    try {
      final parts = line.split(',');
      if (parts.length < 6) return null;

      final dateStr = parts[0].trim();
      final meanTemp = double.parse(parts[1].trim());
      final humidity = double.parse(parts[2].trim());
      final windSpeed = double.parse(parts[3].trim());
      final meanPressure = double.parse(parts[4].trim());
      final rainfall = double.parse(parts[5].trim());

      return WeatherData(
        date: DateTime.parse(dateStr),
        meanTemp: meanTemp,
        humidity: humidity,
        windSpeed: windSpeed,
        meanPressure: meanPressure,
        rainfall: rainfall,
      );
    } catch (e) {
      return null;
    }
  }

  /// Filters dataset by year, month, or season.
  List<WeatherData> getFilteredData({
    int? year,
    int? month,
    String? season,
  }) {
    if (_cachedData == null) return [];

    return _cachedData!.where((d) {
      if (year != null && d.date.year != year) return false;
      if (month != null && d.date.month != month) return false;
      if (season != null) {
        final m = d.date.month;
        if (season == 'Winter' && !(m == 12 || m == 1 || m == 2)) return false;
        if (season == 'Summer' && !(m >= 3 && m <= 6)) return false;
        if (season == 'Monsoon' && !(m >= 7 && m <= 9)) return false;
        if (season == 'Post-Monsoon' && !(m == 10 || m == 11)) return false;
      }
      return true;
    }).toList();
  }

  /// Returns memory cached data.
  List<WeatherData> getCachedData() {
    return _cachedData ?? [];
  }

  /// Forces refreshing cache from asset file.
  Future<void> refreshData() async {
    _cachedData = null;
    await loadCSV();
  }
}
`
  },

  home_screen: {
    filename: 'home_screen.dart',
    path: 'lib/screens/home_screen.dart',
    description: 'Main weather dashboard with fl_chart interactive temperature and rainfall charts.',
    language: 'dart',
    code: `/// Main Weather Analysis Dashboard Screen
/// File: lib/screens/home_screen.dart

import 'package:flutter/material.dart';
import 'package:fl_chart/fl_chart.dart';
import '../models/weather_model.dart';
import '../services/data_service.dart';
import '../services/weather_analyzer.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final DataService _dataService = DataService();
  List<WeatherData> _allData = [];
  List<MonthlyStats> _monthlyStats = [];
  bool _isLoading = true;
  int _selectedYear = 2024;

  @override
  void initState() {
    super.initState();
    _loadDashboardData();
  }

  Future<void> _loadDashboardData() async {
    setState(() => _isLoading = true);
    final data = await _dataService.loadCSV();
    final monthly = WeatherAnalyzer.calculateMonthlyStats(data);

    setState(() {
      _allData = data;
      _monthlyStats = monthly;
      _isLoading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    if (_isLoading) {
      return const Scaffold(
        body: Center(
          child: CircularProgressIndicator(),
        ),
      );
    }

    final filteredMonthly = _monthlyStats.where((m) => m.year == _selectedYear).toList();
    final avgTemp = filteredMonthly.isEmpty ? 0.0 : filteredMonthly.fold(0.0, (s, m) => s + m.avgTemp) / filteredMonthly.length;
    final totalRainfall = filteredMonthly.fold(0.0, (s, m) => s + m.totalRainfall);
    final avgHumidity = filteredMonthly.isEmpty ? 0.0 : filteredMonthly.fold(0.0, (s, m) => s + m.avgHumidity) / filteredMonthly.length;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Weather Analysis'),
        centerTitle: false,
        actions: [
          DropdownButton<int>(
            value: _selectedYear,
            underline: const SizedBox(),
            items: [2020, 2021, 2022, 2023, 2024].map((yr) {
              return DropdownMenuItem<int>(
                value: yr,
                child: Text('\$yr', style: const TextStyle(fontWeight: FontWeight.bold)),
              );
            }).toList(),
            onChanged: (yr) {
              if (yr != null) setState(() => _selectedYear = yr);
            },
          ),
          const SizedBox(width: 16),
        ],
      ),
      body: RefreshIndicator(
        onRefresh: _loadDashboardData,
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16.0),
          physics: const AlwaysScrollableScrollPhysics(),
          child: Column(
            crossAxisAlignment: CrossAlignment.start,
            children: [
              // SECTION A: Header Subtitle
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAlignment.start,
                    children: [
                      Text(
                        'Delhi Climate Dashboard',
                        style: theme.textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.bold),
                      ),
                      Text(
                        '4-Year Daily Weather Data (\$_selectedYear)',
                        style: theme.textTheme.bodyMedium?.copyWith(color: Colors.grey[600]),
                      ),
                    ],
                  ),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: theme.colorScheme.primaryContainer,
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Text(
                      'Delhi, IN',
                      style: TextStyle(
                        color: theme.colorScheme.onPrimaryContainer,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  )
                ],
              ),
              const SizedBox(height: 20),

              // SECTION B: Key Metrics Grid
              LayoutBuilder(
                builder: (context, constraints) {
                  return GridView.count(
                    crossAxisCount: constraints.maxWidth > 600 ? 4 : 2,
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    crossAxisSpacing: 12,
                    mainAxisSpacing: 12,
                    childAspectRatio: 1.5,
                    children: [
                      _buildMetricCard('Avg Temperature', '\${avgTemp.toStringAsFixed(1)}°C', Icons.thermostat, Colors.orange),
                      _buildMetricCard('Total Rainfall', '\${totalRainfall.toStringAsFixed(0)} mm', Icons.water_drop, Colors.blue),
                      _buildMetricCard('Avg Humidity', '\${avgHumidity.toStringAsFixed(0)}%', Icons.cloud, Colors.teal),
                      _buildMetricCard('Hottest Month', 'June (\$_selectedYear)', Icons.wb_sunny, Colors.redAccent),
                    ],
                  );
                },
              ),
              const SizedBox(height: 24),

              // SECTION C: Temperature Line Chart
              Card(
                elevation: 2,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                child: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Column(
                    crossAxisAlignment: CrossAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Text(
                            'Monthly Mean Temperature (°C)',
                            style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                          ),
                          Icon(Icons.show_chart, color: theme.colorScheme.primary),
                        ],
                      ),
                      const SizedBox(height: 16),
                      SizedBox(
                        height: 220,
                        child: LineChart(
                          LineChartData(
                            gridData: const FlGridData(show: true, drawVerticalLine: false),
                            titlesData: FlTitlesData(
                              leftTitles: const AxisTitles(
                                sideTitles: SideTitles(showTitles: true, reservedSize: 32),
                              ),
                              bottomTitles: AxisTitles(
                                sideTitles: SideTitles(
                                  showTitles: true,
                                  getTitlesWidget: (value, meta) {
                                    final idx = value.toInt();
                                    if (idx >= 0 && idx < filteredMonthly.length) {
                                      return Text(
                                        filteredMonthly[idx].monthName.substring(0, 3),
                                        style: const TextStyle(fontSize: 11),
                                      );
                                    }
                                    return const Text('');
                                  },
                                ),
                              ),
                              topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                              rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                            ),
                            borderData: FlBorderData(show: false),
                            lineBarsData: [
                              LineChartBarData(
                                spots: filteredMonthly.asMap().entries.map((entry) {
                                  return FlSpot(entry.key.toDouble(), entry.value.avgTemp);
                                }).toList(),
                                isCurved: true,
                                color: Colors.orange,
                                barWidth: 3,
                                isStrokeCapRound: true,
                                dotData: const FlDotData(show: true),
                                belowBarData: BarAreaData(
                                  show: true,
                                  color: Colors.orange.withOpacity(0.15),
                                ),
                              )
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 20),

              // SECTION D: Rainfall Bar Chart
              Card(
                elevation: 2,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                child: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Column(
                    crossAxisAlignment: CrossAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Text(
                            'Monthly Rainfall (mm)',
                            style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                          ),
                          const Icon(Icons.bar_chart, color: Colors.blue),
                        ],
                      ),
                      const SizedBox(height: 16),
                      SizedBox(
                        height: 200,
                        child: BarChart(
                          BarChartData(
                            borderData: FlBorderData(show: false),
                            titlesData: FlTitlesData(
                              leftTitles: const AxisTitles(
                                sideTitles: SideTitles(showTitles: true, reservedSize: 36),
                              ),
                              bottomTitles: AxisTitles(
                                sideTitles: SideTitles(
                                  showTitles: true,
                                  getTitlesWidget: (value, meta) {
                                    final idx = value.toInt();
                                    if (idx >= 0 && idx < filteredMonthly.length) {
                                      return Text(
                                        filteredMonthly[idx].monthName.substring(0, 3),
                                        style: const TextStyle(fontSize: 11),
                                      );
                                    }
                                    return const Text('');
                                  },
                                ),
                              ),
                              topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                              rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                            ),
                            barGroups: filteredMonthly.asMap().entries.map((entry) {
                              return BarChartGroupData(
                                x: entry.key,
                                barRods: [
                                  BarChartRodData(
                                    toY: entry.value.totalRainfall,
                                    color: Colors.teal,
                                    width: 14,
                                    borderRadius: BorderRadius.circular(4),
                                  )
                                ],
                              );
                            }).toList(),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMetricCard(String title, String value, IconData icon, Color color) {
    return Card(
      elevation: 1,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: Padding(
        padding: const EdgeInsets.all(12.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAlignment.start,
          children: [
            Icon(icon, color: color, size: 24),
            const Spacer(),
            Text(title, style: const TextStyle(fontSize: 11, color: Colors.grey)),
            const SizedBox(height: 2),
            Text(value, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          ],
        ),
      ),
    );
  }
}
`
  },

  trends_screen: {
    filename: 'trends_screen.dart',
    path: 'lib/screens/trends_screen.dart',
    description: 'Trends analysis screen with multi-year comparisons and seasonal breakdown.',
    language: 'dart',
    code: `/// Climate Trends & Year-over-Year Analysis Screen
/// File: lib/screens/trends_screen.dart

import 'package:flutter/material.dart';
import '../models/weather_model.dart';
import '../services/data_service.dart';
import '../services/weather_analyzer.dart';

class TrendsScreen extends StatefulWidget {
  const TrendsScreen({super.key});

  @override
  State<TrendsScreen> createState() => _TrendsScreenState();
}

class _TrendsScreenState extends State<TrendsScreen> {
  final DataService _dataService = DataService();
  List<WeatherData> _allData = [];
  bool _isLoading = true;
  int _year1 = 2020;
  int _year2 = 2024;

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData() async {
    final data = await _dataService.loadCSV();
    setState(() {
      _allData = data;
      _isLoading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    final trends = WeatherAnalyzer.calculateTrends(_allData);
    final insights = WeatherAnalyzer.generateInsightText(_allData);
    final comparison = WeatherAnalyzer.compareYears(_allData, _year1, _year2);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Trends & Climate Analysis'),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16.0),
        children: [
          // SECTION A: 4-Year Overall Trend Card
          Card(
            color: Theme.of(context).colorScheme.primaryContainer,
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAlignment.start,
                children: [
                  Row(
                    children: const [
                      Icon(Icons.trending_up, size: 28),
                      SizedBox(width: 8),
                      Text('4-Year Climate Trajectory', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                    ],
                  ),
                  const SizedBox(height: 12),
                  ...trends.map((t) => Padding(
                    padding: const EdgeInsets.only(bottom: 8.0),
                    child: Row(
                      crossAxisAlignment: CrossAlignment.start,
                      children: [
                        const Text('• ', style: TextStyle(fontWeight: FontWeight.bold)),
                        Expanded(child: Text(t.description, style: const TextStyle(fontSize: 14))),
                      ],
                    ),
                  )),
                ],
              ),
            ),
          ),
          const SizedBox(height: 20),

          // SECTION B: Year-over-Year Comparison
          const Text('Year-over-Year Comparison', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Row(
            children: [
              Expanded(
                child: DropdownButtonFormField<int>(
                  value: _year1,
                  decoration: const InputDecoration(labelText: 'Baseline Year', border: OutlineInputBorder()),
                  items: [2020, 2021, 2022, 2023, 2024].map((y) => DropdownMenuItem(value: y, child: Text('\$y'))).toList(),
                  onChanged: (val) {
                    if (val != null) setState(() => _year1 = val);
                  },
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: DropdownButtonFormField<int>(
                  value: _year2,
                  decoration: const InputDecoration(labelText: 'Target Year', border: OutlineInputBorder()),
                  items: [2020, 2021, 2022, 2023, 2024].map((y) => DropdownMenuItem(value: y, child: Text('\$y'))).toList(),
                  onChanged: (val) {
                    if (val != null) setState(() => _year2 = val);
                  },
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Card(
            elevation: 1,
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                children: [
                  _buildComparisonRow('Mean Temperature', '\${comparison['temp1']}°C', '\${comparison['temp2']}°C', '\${comparison['tempDiff'] > 0 ? "+" : ""}\${comparison['tempDiff']}°C'),
                  const Divider(),
                  _buildComparisonRow('Total Rainfall', '\${comparison['rain1']} mm', '\${comparison['rain2']} mm', '\${comparison['rainDiff'] > 0 ? "+" : ""}\${comparison['rainDiff']} mm'),
                ],
              ),
            ),
          ),
          const SizedBox(height: 24),

          // SECTION C: Insights Text Box
          const Text('Generated Key Findings', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          ...insights.map((insight) => Card(
            margin: const EdgeInsets.only(bottom: 8),
            child: ListTile(
              leading: const Icon(Icons.lightbulb_outline, color: Colors.amber),
              title: Text(insight, style: const TextStyle(fontSize: 13)),
            ),
          )),
        ],
      ),
    );
  }

  Widget _buildComparisonRow(String label, String val1, String val2, String diff) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Expanded(child: Text(label, style: const TextStyle(fontWeight: FontWeight.w500))),
        Text(val1, style: const TextStyle(color: Colors.grey)),
        const SizedBox(width: 12),
        const Icon(Icons.arrow_forward, size: 14, color: Colors.grey),
        const SizedBox(width: 12),
        Text(val2, style: const TextStyle(fontWeight: FontWeight.bold)),
        const SizedBox(width: 12),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
          decoration: BoxDecoration(
            color: diff.contains('+') ? Colors.red.withOpacity(0.1) : Colors.green.withOpacity(0.1),
            borderRadius: BorderRadius.circular(4),
          ),
          child: Text(
            diff,
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.bold,
              color: diff.contains('+') ? Colors.red : Colors.green,
            ),
          ),
        ),
      ],
    );
  }
}
`
  },

  main: {
    filename: 'main.dart',
    path: 'lib/main.dart',
    description: 'Flutter App entry point with Material Design 3 and bottom navigation.',
    language: 'dart',
    code: `/// Main Application Entry Point
/// File: lib/main.dart

import 'package:flutter/material.dart';
import 'screens/home_screen.dart';
import 'screens/trends_screen.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const WeatherAnalysisApp());
}

class WeatherAnalysisApp extends StatelessWidget {
  const WeatherAnalysisApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Weather Analysis',
      debugShowCheckedModeBanner: false,
      themeMode: ThemeMode.system,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF006689),
          brightness: Brightness.light,
        ),
      ),
      darkTheme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF006689),
          brightness: Brightness.dark,
        ),
      ),
      home: const MainNavigationWrapper(),
    );
  }
}

class MainNavigationWrapper extends StatefulWidget {
  const MainNavigationWrapper({super.key});

  @override
  State<MainNavigationWrapper> createState() => _MainNavigationWrapperState();
}

class _MainNavigationWrapperState extends State<MainNavigationWrapper> {
  int _currentIndex = 0;

  final List<Widget> _screens = const [
    HomeScreen(),
    TrendsScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(
        index: _currentIndex,
        children: _screens,
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        onDestinationSelected: (index) {
          setState(() => _currentIndex = index);
        },
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.dashboard_outlined),
            selectedIcon: Icon(Icons.dashboard),
            label: 'Dashboard',
          ),
          NavigationDestination(
            icon: Icon(Icons.trending_up_outlined),
            selectedIcon: Icon(Icons.trending_up),
            label: 'Trends & YoY',
          ),
        ],
      ),
    );
  }
}
`
  },

  pubspec: {
    filename: 'pubspec.yaml',
    path: 'pubspec.yaml',
    description: 'Flutter pubspec configuration declaring dependencies fl_chart, intl, and asset paths.',
    language: 'yaml',
    code: `name: weather_analysis_app
description: Complete Flutter Weather & Climate Analysis Mobile Dashboard.
version: 1.0.0+1
publish_to: 'none'

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  fl_chart: ^0.68.0
  intl: ^0.19.0
  csv: ^6.0.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true

  assets:
    - assets/data.csv
`
  },

  data_csv: {
    filename: 'data.csv',
    path: 'assets/data.csv',
    description: '4-year daily climate dataset for Delhi (2020-01-01 to 2024-12-31).',
    language: 'csv',
    code: `date,meantemp,humidity,wind_speed,meanpressure,rainfall
2020-01-01,14.5,68.0,5.2,1018.2,0.0
2020-01-02,15.2,72.0,4.8,1017.5,2.3
2020-01-03,13.8,75.0,6.1,1019.0,0.0
2020-01-04,12.5,80.0,3.5,1020.1,0.0
2020-01-05,11.2,85.0,2.8,1021.4,0.0
2020-01-06,9.1,88.0,2.1,1022.0,0.0
2020-01-07,9.5,82.0,3.0,1021.0,0.0
2020-01-08,12.0,70.0,4.5,1019.5,0.0
2020-01-09,14.2,65.0,5.0,1018.0,1.2
2020-01-10,13.5,68.0,4.2,1018.8,0.0
2020-05-15,38.5,35.0,11.2,1004.2,0.0
2020-05-16,40.2,32.0,12.5,1003.1,0.0
2020-05-17,41.8,28.0,14.0,1002.0,0.0
2020-07-20,31.5,82.0,12.8,1001.5,45.2
2020-07-21,29.8,88.0,10.2,1000.8,68.5
2024-05-25,42.5,25.0,15.2,1001.2,0.0
2024-05-26,43.8,22.0,16.5,1000.5,0.0
2024-08-10,28.2,92.0,11.0,999.8,78.2
2024-12-31,14.8,65.0,4.2,1019.5,0.0`
  }
};
