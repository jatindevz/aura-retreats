import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';

import '../../theme/app_colors.dart';

class ExperienceDetailScreen extends StatefulWidget {
  final String experienceId;

  const ExperienceDetailScreen({super.key, required this.experienceId});

  @override
  State<ExperienceDetailScreen> createState() => _ExperienceDetailScreenState();
}

class _ExperienceDetailScreenState extends State<ExperienceDetailScreen> {
  int _guests = 1;

  @override
  Widget build(BuildContext context) {
    final experience = {
      'name': 'Traditional Tea Ceremony',
      'description': 'Immerse yourself in the meditative art of Japanese tea ceremony. Learn the precise movements, philosophy, and spirituality behind this centuries-old tradition. Our tea master will guide you through the ritual, from the preparation of the matcha to the mindful drinking of the tea.',
      'image': 'https://images.unsplash.com/photo-1545048702-79362596cdc9?w=800&q=80',
      'duration': 90,
      'price': 15000,
      'max_guests': 4,
      'highlights': ['Matcha Preparation', 'Zen Philosophy', 'Garden View', 'Take Home Tea Set'],
      'includes': ['Premium matcha tea', 'Traditional sweets', 'Garden access', 'Photo opportunities'],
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
                imageUrl: experience['image'] as String,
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
                          experience['name'] as String,
                          style: Theme.of(context).textTheme.headlineMedium,
                        ),
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(
                            '¥${experience['price']}',
                            style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                              color: AppColors.champagneGold,
                            ),
                          ),
                          Text(
                            'per person',
                            style: Theme.of(context).textTheme.bodySmall,
                          ),
                        ],
                      ),
                    ],
                  ).animate().fadeIn(duration: 400.ms),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      const Icon(Icons.access_time, size: 16, color: AppColors.white60),
                      const SizedBox(width: 8),
                      Text(
                        '${experience['duration']} minutes',
                        style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.white60),
                      ),
                      const SizedBox(width: 24),
                      const Icon(Icons.people, size: 16, color: AppColors.white60),
                      const SizedBox(width: 8),
                      Text(
                        'Max ${experience['max_guests']} guests',
                        style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.white60),
                      ),
                    ],
                  ),
                  const SizedBox(height: 24),
                  Text(
                    experience['description'] as String,
                    style: Theme.of(context).textTheme.bodyLarge?.copyWith(height: 1.8),
                  ).animate(delay: 200.ms).fadeIn(),
                  const SizedBox(height: 32),
                  Text(
                    'Highlights',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 300.ms).fadeIn(),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: (experience['highlights'] as List).map((highlight) {
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                        decoration: BoxDecoration(
                          color: AppColors.charcoal,
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Icon(Icons.check_circle, size: 16, color: AppColors.champagneGold),
                            const SizedBox(width: 8),
                            Text(
                              highlight,
                              style: Theme.of(context).textTheme.bodySmall,
                            ),
                          ],
                        ),
                      );
                    }).toList(),
                  ).animate(delay: 400.ms).fadeIn(),
                  const SizedBox(height: 32),
                  Text(
                    'What\'s Included',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 500.ms).fadeIn(),
                  const SizedBox(height: 16),
                  ...List.generate((experience['includes'] as List).length, (index) {
                    final item = (experience['includes'] as List)[index];
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: Row(
                        children: [
                          const Icon(Icons.check, size: 20, color: AppColors.sage),
                          const SizedBox(width: 12),
                          Text(
                            item,
                            style: Theme.of(context).textTheme.bodyMedium,
                          ),
                        ],
                      ),
                    ).animate(delay: 600.ms).fadeIn().slideX(begin: -0.1, end: 0);
                  }),
                  const SizedBox(height: 32),
                  Row(
                    children: [
                      Text('Guests', style: Theme.of(context).textTheme.titleMedium),
                      const Spacer(),
                      IconButton(
                        icon: const Icon(Icons.remove_circle_outline, color: AppColors.white60),
                        onPressed: _guests > 1 ? () => setState(() => _guests--) : null,
                      ),
                      Text('$_guests', style: Theme.of(context).textTheme.titleMedium),
                      IconButton(
                        icon: const Icon(Icons.add_circle_outline, color: AppColors.champagneGold),
                        onPressed: _guests < (experience['max_guests'] as int) ? () => setState(() => _guests++) : null,
                      ),
                    ],
                  ).animate(delay: 1000.ms).fadeIn(),
                  const SizedBox(height: 8),
                  Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: AppColors.charcoal,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('Total', style: Theme.of(context).textTheme.titleMedium),
                        Text(
                          '¥${(experience['price'] as int) * _guests}',
                          style: Theme.of(context).textTheme.titleLarge?.copyWith(
                            color: AppColors.champagneGold,
                          ),
                        ),
                      ],
                    ),
                  ).animate(delay: 1100.ms).fadeIn().slideX(begin: -0.1, end: 0),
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
              onPressed: () => context.push('/booking/summary', extra: {
                'itemType': 'experience',
                'itemId': widget.experienceId,
                'guests': _guests,
              }),
              child: const Text('Book Experience'),
            ),
          ),
        ),
      ).animate(delay: 1200.ms).fadeIn().slideY(begin: 0.2, end: 0),
    );
  }
}
