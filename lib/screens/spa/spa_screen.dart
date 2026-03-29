import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';

import '../../theme/app_colors.dart';
import '../../providers/bookings_provider.dart';

class SpaScreen extends ConsumerWidget {
  const SpaScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final treatmentsAsync = ref.watch(treatmentsProvider);

    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            expandedHeight: 200,
            pinned: true,
            backgroundColor: AppColors.deepBlack,
            flexibleSpace: FlexibleSpaceBar(
              background: Stack(
                fit: StackFit.expand,
                children: [
                  CachedNetworkImage(
                    imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
                    fit: BoxFit.cover,
                    placeholder: (context, url) => Container(color: AppColors.charcoal),
                    errorWidget: (context, url, error) => Container(color: AppColors.charcoal),
                  ),
                  Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [AppColors.black60, AppColors.deepBlack],
                      ),
                    ),
                  ),
                  Positioned(
                    bottom: 24,
                    left: 24,
                    child: Text(
                      'Wellness & Spa',
                      style: Theme.of(context).textTheme.displaySmall,
                    ),
                  ),
                ],
              ),
            ),
          ),
          treatmentsAsync.when(
            data: (treatments) => SliverList(
              delegate: SliverChildBuilderDelegate(
                (context, index) {
                  final treatment = treatments[index];
                  return Padding(
                    padding: const EdgeInsets.all(24),
                    child: GestureDetector(
                      onTap: () => context.push('/treatment/${treatment['id']}'),
                      child: Container(
                        height: 200,
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(16),
                          color: AppColors.charcoal,
                        ),
                        child: Row(
                          children: [
                            ClipRRect(
                              borderRadius: const BorderRadius.horizontal(left: Radius.circular(16)),
                              child: CachedNetworkImage(
                                imageUrl: treatment['image'] as String,
                                width: 140,
                                height: 200,
                                fit: BoxFit.cover,
                              ),
                            ),
                            Expanded(
                              child: Padding(
                                padding: const EdgeInsets.all(16),
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    Text(
                                      treatment['name'] as String,
                                      style: Theme.of(context).textTheme.titleMedium,
                                    ),
                                    const SizedBox(height: 8),
                                    Row(
                                      children: [
                                        const Icon(Icons.access_time, size: 14, color: AppColors.white60),
                                        const SizedBox(width: 4),
                                        Text(
                                          '${treatment['duration']} min',
                                          style: Theme.of(context).textTheme.bodySmall,
                                        ),
                                      ],
                                    ),
                                    const SizedBox(height: 4),
                                    Text(
                                      '¥${treatment['price']}',
                                      style: Theme.of(context).textTheme.titleMedium?.copyWith(
                                        color: AppColors.champagneGold,
                                      ),
                                    ),
                                    const SizedBox(height: 8),
                                    Wrap(
                                      spacing: 4,
                                      runSpacing: 4,
                                      children: (treatment['benefits'] as List).take(2).map((b) {
                                        return Container(
                                          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                          decoration: BoxDecoration(
                                            color: AppColors.sage.withValues(alpha: 0.2),
                                            borderRadius: BorderRadius.circular(4),
                                          ),
                                          child: Text(
                                            b as String,
                                            style: Theme.of(context).textTheme.labelSmall?.copyWith(color: AppColors.sage),
                                          ),
                                        );
                                      }).toList(),
                                    ),
                                  ],
                                ),
                              ),
                            ),
                          ],
                        ),
                      ).animate(delay: (index * 100).ms).fadeIn().slideX(begin: 0.2, end: 0),
                    ),
                  );
                },
                childCount: treatments.length,
              ),
            ),
            loading: () => const SliverFillRemaining(
              child: Center(child: CircularProgressIndicator(color: AppColors.champagneGold)),
            ),
            error: (_, __) => const SliverFillRemaining(
              child: Center(child: Text('Error loading treatments')),
            ),
          ),
        ],
      ),
    );
  }
}
