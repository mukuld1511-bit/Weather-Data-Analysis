/// Weather Analysis & Climate Data Models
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

  const WeatherData({
    required this.date,
    required this.meanTemp,
    required this.humidity,
    required this.windSpeed,
    required this.meanPressure,
  });

  /// Factory constructor to deserialize JSON object into WeatherData.
  factory WeatherData.fromJson(Map<String, dynamic> json) {
    return WeatherData(
      date: DateTime.parse(json['date'] as String),
      meanTemp: (json['meanTemp'] as num).toDouble(),
      humidity: (json['humidity'] as num).toDouble(),
      windSpeed: (json['windSpeed'] as num).toDouble(),
      meanPressure: (json['meanPressure'] as num).toDouble(),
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
    };
  }

  /// Creates a copy of WeatherData with modified attributes.
  WeatherData copyWith({
    DateTime? date,
    double? meanTemp,
    double? humidity,
    double? windSpeed,
    double? meanPressure,
  }) {
    return WeatherData(
      date: date ?? this.date,
      meanTemp: meanTemp ?? this.meanTemp,
      humidity: humidity ?? this.humidity,
      windSpeed: windSpeed ?? this.windSpeed,
      meanPressure: meanPressure ?? this.meanPressure,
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
          meanPressure == other.meanPressure;

  @override
  int get hashCode =>
      date.hashCode ^
      meanTemp.hashCode ^
      humidity.hashCode ^
      windSpeed.hashCode ^
      meanPressure.hashCode;

  @override
  String toString() {
    return 'WeatherData(date: $date, meanTemp: $meanTemp°C, humidity: $humidity%, windSpeed: ${windSpeed}km/h)';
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
  final double avgPressure;
  final double avgHumidity;
  final double avgWindSpeed;

  const MonthlyStats({
    required this.month,
    required this.monthName,
    required this.year,
    required this.avgTemp,
    required this.maxTemp,
    required this.minTemp,
    required this.avgPressure,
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
      avgPressure: (json['avgPressure'] as num).toDouble(),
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
      'avgPressure': avgPressure,
      'avgHumidity': avgHumidity,
      'avgWindSpeed': avgWindSpeed,
    };
  }
}

/// Represents an extreme weather anomaly event (heatwave, cold spell, high wind).
@immutable
class AnomalyEvent {
  final DateTime date;
  final String type; // "heatwave", "extreme_cold", "high_wind"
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

/// Represents climate trends over time (temperature, wind speed, pressure).
@immutable
class Trend {
  final String metric; // "temperature", "wind_speed", "pressure"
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
