import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';

import '../../theme/app_colors.dart';
import '../../providers/bookings_provider.dart';

class DiningScreen extends ConsumerWidget {
  const DiningScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final restaurantsAsync = ref.watch(restaurantsProvider);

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
                    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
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
                      'Dining',
                      style: Theme.of(context).textTheme.displaySmall,
                    ),
                  ),
                ],
              ),
            ),
          ),
          restaurantsAsync.when(
            data: (restaurants) => SliverList(
              delegate: SliverChildBuilderDelegate(
                (context, index) {
                  final restaurant = restaurants[index];
                  return Padding(
                    padding: const EdgeInsets.all(24),
                    child: GestureDetector(
                      onTap: () => context.push('/restaurant/${restaurant['id']}'),
                      child: Container(
                        height: 260,
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(16),
                          color: AppColors.charcoal,
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Expanded(
                              child: ClipRRect(
                                borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
                                child: CachedNetworkImage(
                                  imageUrl: restaurant['image'] as String,
                                  width: double.infinity,
                                  fit: BoxFit.cover,
                                ),
                              ),
                            ),
                            Padding(
                              padding: const EdgeInsets.all(16),
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                    children: [
                                      Expanded(
                                        child: Text(
                                          restaurant['name'] as String,
                                          style: Theme.of(context).textTheme.titleMedium,
                                        ),
                                      ),
                                      Row(
                                        children: [
                                          const Icon(Icons.star, color: AppColors.champagneGold, size: 16),
                                          const SizedBox(width: 4),
                                          Text(
                                            '${restaurant['rating']}',
                                            style: Theme.of(context).textTheme.bodyMedium,
                                          ),
                                        ],
                                      ),
                                    ],
                                  ),
                                  const SizedBox(height: 4),
                                  Text(
                                    restaurant['cuisine'] as String,
                                    style: Theme.of(context).textTheme.bodySmall?.copyWith(color: AppColors.sage),
                                  ),
                                  const SizedBox(height: 4),
                                  Text(
                                    restaurant['price_range'] as String,
                                    style: Theme.of(context).textTheme.bodySmall,
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ).animate(delay: (index * 100).ms).fadeIn().slideY(begin: 0.2, end: 0),
                    ),
                  );
                },
                childCount: restaurants.length,
              ),
            ),
            loading: () => const SliverFillRemaining(
              child: Center(child: CircularProgressIndicator(color: AppColors.champagneGold)),
            ),
            error: (_, __) => const SliverFillRemaining(
              child: Center(child: Text('Error loading restaurants')),
            ),
          ),
        ],
      ),
    );
  }
}
