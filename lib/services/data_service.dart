/// Data Loading, CSV Parsing & In-Memory Caching Service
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
      final lines = csvString.split('\n');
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
      print('Error parsing CSV asset file: $e');
      return [];
    }
  }

  /// Parses a single comma-separated line into a WeatherData object.
  WeatherData? parseCSVLine(String line) {
    try {
      final parts = line.split(',');
      if (parts.length < 5) return null;

      final dateStr = parts[0].trim();
      final meanTemp = double.parse(parts[1].trim());
      final humidity = double.parse(parts[2].trim());
      final windSpeed = double.parse(parts[3].trim());
      final meanPressure = double.parse(parts[4].trim());

      return WeatherData(
        date: DateTime.parse(dateStr),
        meanTemp: meanTemp,
        humidity: humidity,
        windSpeed: windSpeed,
        meanPressure: meanPressure,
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
