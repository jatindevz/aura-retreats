import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';

import '../../theme/app_colors.dart';

class TreatmentDetailScreen extends StatefulWidget {
  final String treatmentId;

  const TreatmentDetailScreen({super.key, required this.treatmentId});

  @override
  State<TreatmentDetailScreen> createState() => _TreatmentDetailScreenState();
}

class _TreatmentDetailScreenState extends State<TreatmentDetailScreen> {
  DateTime? _selectedDate;
  String? _selectedTime;

  final List<String> _availableTimes = ['10:00 AM', '11:30 AM', '2:00 PM', '3:30 PM', '5:00 PM'];

  @override
  Widget build(BuildContext context) {
    final treatment = {
      'name': 'Signature Zen Massage',
      'description': 'A harmonious blend of traditional Japanese massage techniques, including shiatsu and deep tissue work. This signature treatment promotes energy flow, relieves muscle tension, and induces profound relaxation.',
      'image': 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
      'duration': 90,
      'price': 18000,
      'benefits': ['Deep Relaxation', 'Muscle Relief', 'Improved Circulation', 'Stress Reduction'],
      'process': [
        {'step': '1', 'title': 'Consultation', 'description': 'Discuss your needs and preferences'},
        {'step': '2', 'title': 'Aromatherapy', 'description': 'Relax with essential oils'},
        {'step': '3', 'title': 'Massage', 'description': 'Full body treatment'},
        {'step': '4', 'title': 'Refreshments', 'description': 'Enjoy herbal tea'},
      ],
    };

    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            expandedHeight: 300,
            pinned: true,
            backgroundColor: AppColors.deepBlack,
            flexibleSpace: FlexibleSpaceBar(
              background: CachedNetworkImage(
                imageUrl: treatment['image'] as String,
                fit: BoxFit.cover,
                placeholder: (context, url) => Container(color: AppColors.charcoal),
                errorWidget: (context, url, error) => Container(color: AppColors.charcoal),
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Text(
                          treatment['name'] as String,
                          style: Theme.of(context).textTheme.headlineMedium,
                        ),
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(
                            '¥${treatment['price']}',
                            style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                              color: AppColors.champagneGold,
                            ),
                          ),
                          Text(
                            '${treatment['duration']} min',
                            style: Theme.of(context).textTheme.bodySmall,
                          ),
                        ],
                      ),
                    ],
                  ).animate().fadeIn(duration: 400.ms),
                  const SizedBox(height: 24),
                  Text(
                    treatment['description'] as String,
                    style: Theme.of(context).textTheme.bodyLarge?.copyWith(height: 1.8),
                  ).animate(delay: 200.ms).fadeIn(),
                  const SizedBox(height: 32),
                  Text(
                    'Benefits',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 300.ms).fadeIn(),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: (treatment['benefits'] as List).map((benefit) {
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                        decoration: BoxDecoration(
                          color: AppColors.sage.withValues(alpha: 0.2),
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: AppColors.sage.withValues(alpha: 0.5)),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Icon(Icons.check, size: 16, color: AppColors.sage),
                            const SizedBox(width: 8),
                            Text(
                              benefit,
                              style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.sage),
                            ),
                          ],
                        ),
                      );
                    }).toList(),
                  ).animate(delay: 400.ms).fadeIn(),
                  const SizedBox(height: 32),
                  Text(
                    'Experience',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 500.ms).fadeIn(),
                  const SizedBox(height: 16),
                  ...List.generate((treatment['process'] as List).length, (index) {
                    final step = (treatment['process'] as List)[index] as Map<String, dynamic>;
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 16),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            width: 32,
                            height: 32,
                            decoration: BoxDecoration(
                              color: AppColors.champagneGold.withValues(alpha: 0.2),
                              borderRadius: BorderRadius.circular(16),
                            ),
                            child: Center(
                              child: Text(
                                step['step'] as String,
                                style: Theme.of(context).textTheme.labelLarge?.copyWith(
                                  color: AppColors.champagneGold,
                                ),
                              ),
                            ),
                          ),
                          const SizedBox(width: 16),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  step['title'] as String,
                                  style: Theme.of(context).textTheme.titleSmall,
                                ),
                                Text(
                                  step['description'] as String,
                                  style: Theme.of(context).textTheme.bodySmall,
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ).animate(delay: 600.ms).fadeIn().slideX(begin: -0.1, end: 0);
                  }),
                  const SizedBox(height: 32),
                  Text(
                    'Select Date & Time',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 1000.ms).fadeIn(),
                  const SizedBox(height: 16),
                  SizedBox(
                    height: 80,
                    child: ListView.builder(
                      scrollDirection: Axis.horizontal,
                      itemCount: 7,
                      itemBuilder: (context, index) {
                        final date = DateTime.now().add(Duration(days: index + 1));
                        final isSelected = _selectedDate?.day == date.day;
                        return Padding(
                          padding: const EdgeInsets.only(right: 12),
                          child: GestureDetector(
                            onTap: () => setState(() => _selectedDate = date),
                            child: Container(
                              width: 56,
                              decoration: BoxDecoration(
                                color: isSelected ? AppColors.champagneGold : AppColors.charcoal,
                                borderRadius: BorderRadius.circular(12),
                                border: Border.all(
                                  color: isSelected ? AppColors.champagneGold : AppColors.white10,
                                ),
                              ),
                              child: Column(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  Text(
                                    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][date.weekday - 1],
                                    style: Theme.of(context).textTheme.labelSmall?.copyWith(
                                      color: isSelected ? AppColors.pureBlack : AppColors.white60,
                                    ),
                                  ),
                                  Text(
                                    '${date.day}',
                                    style: Theme.of(context).textTheme.titleLarge?.copyWith(
                                      color: isSelected ? AppColors.pureBlack : AppColors.ivory,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        );
                      },
                    ),
                  ).animate(delay: 1100.ms).fadeIn(),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: _availableTimes.map((time) {
                      final isSelected = _selectedTime == time;
                      return GestureDetector(
                        onTap: () => setState(() => _selectedTime = time),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                          decoration: BoxDecoration(
                            color: isSelected ? AppColors.champagneGold : AppColors.charcoal,
                            borderRadius: BorderRadius.circular(8),
                            border: Border.all(
                              color: isSelected ? AppColors.champagneGold : AppColors.white10,
                            ),
                          ),
                          child: Text(
                            time,
                            style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                              color: isSelected ? AppColors.pureBlack : AppColors.ivory,
                            ),
                          ),
                        ),
                      );
                    }).toList(),
                  ).animate(delay: 1200.ms).fadeIn(),
                ],
              ),
            ),
          ),
        ],
      ),
      bottomNavigationBar: Container(
        padding: const EdgeInsets.all(24),
        decoration: const BoxDecoration(
          color: AppColors.deepBlack,
          border: Border(top: BorderSide(color: AppColors.white10)),
        ),
        child: SafeArea(
          child: SizedBox(
            width: double.infinity,
            height: 56,
            child: ElevatedButton(
              onPressed: _selectedDate != null && _selectedTime != null
                  ? () => context.push('/booking/summary', extra: {
                        'itemType': 'treatment',
                        'itemId': widget.treatmentId,
                        'startDate': _selectedDate,
                        'guests': 1,
                      })
                  : null,
              child: const Text('Book Treatment'),
            ),
          ),
        ),
      ).animate(delay: 1300.ms).fadeIn().slideY(begin: 0.2, end: 0),
    );
  }
}
