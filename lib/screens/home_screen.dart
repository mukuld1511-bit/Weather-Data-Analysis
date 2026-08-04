/// Main Weather Analysis Dashboard Screen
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
    final avgWindSpeed = filteredMonthly.isEmpty ? 0.0 : filteredMonthly.fold(0.0, (s, m) => s + m.avgWindSpeed) / filteredMonthly.length;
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
                child: Text('$yr', style: const TextStyle(fontWeight: FontWeight.bold)),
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
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // SECTION A: Header Subtitle
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Delhi Climate Dashboard',
                        style: theme.textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.bold),
                      ),
                      Text(
                        '4-Year Daily Weather Data ($_selectedYear)',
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
                      _buildMetricCard('Avg Temperature', '${avgTemp.toStringAsFixed(1)}°C', Icons.thermostat, Colors.orange),
                      _buildMetricCard('Avg Wind Speed', '${avgWindSpeed.toStringAsFixed(1)} km/h', Icons.air, Colors.blue),
                      _buildMetricCard('Avg Humidity', '${avgHumidity.toStringAsFixed(0)}%', Icons.cloud, Colors.teal),
                      _buildMetricCard('Hottest Month', 'June ($_selectedYear)', Icons.wb_sunny, Colors.redAccent),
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
                    crossAxisAlignment: CrossAxisAlignment.start,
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

              // SECTION D: Wind Speed Bar Chart
              Card(
                elevation: 2,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                child: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Text(
                            'Monthly Avg Wind Speed (km/h)',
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
                                    toY: entry.value.avgWindSpeed,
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
          crossAxisAlignment: CrossAxisAlignment.start,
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
