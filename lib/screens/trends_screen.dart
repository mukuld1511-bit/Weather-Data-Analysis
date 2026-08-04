/// Climate Trends & Year-over-Year Analysis Screen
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
                crossAxisAlignment: CrossAxisAlignment.start,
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
                      crossAxisAlignment: CrossAxisAlignment.start,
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
                  items: [2020, 2021, 2022, 2023, 2024].map((y) => DropdownMenuItem(value: y, child: Text('$y'))).toList(),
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
                  items: [2020, 2021, 2022, 2023, 2024].map((y) => DropdownMenuItem(value: y, child: Text('$y'))).toList(),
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
                  _buildComparisonRow('Mean Temperature', '${comparison['temp1']}°C', '${comparison['temp2']}°C', '${comparison['tempDiff'] > 0 ? "+" : ""}${comparison['tempDiff']}°C'),
                  const Divider(),
                  _buildComparisonRow('Avg Wind Speed', '${comparison['wind1']} km/h', '${comparison['wind2']} km/h', '${comparison['windDiff'] > 0 ? "+" : ""}${comparison['windDiff']} km/h'),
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
