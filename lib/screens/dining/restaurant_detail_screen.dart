import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';

import '../../theme/app_colors.dart';

class RestaurantDetailScreen extends StatelessWidget {
  final String restaurantId;

  const RestaurantDetailScreen({super.key, required this.restaurantId});

  @override
  Widget build(BuildContext context) {
    final restaurant = {
      'name': 'Kaiseki Yu',
      'description': 'Experience the pinnacle of Japanese culinary art with our seasonal kaiseki menu. Each dish is crafted using the finest seasonal ingredients, prepared by our award-winning chefs with techniques passed down through generations.',
      'image': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
      'cuisine': 'Japanese Fine Dining',
      'price_range': '¥15,000 - ¥30,000',
      'rating': 4.9,
      'hours': '6:00 PM - 10:00 PM',
      'menu': [
        {'name': 'Seasonal Kaiseki Course', 'price': '¥25,000', 'description': '9-course seasonal tasting menu'},
        {'name': 'Chef\'s Selection Sashimi', 'price': '¥12,000', 'description': 'Premium raw fish selection'},
        {'name': 'Wagyu A5 Steak', 'price': '¥18,000', 'description': 'Grade A5 Japanese wagyu'},
        {'name': 'Vegetarian Zen Plate', 'price': '¥15,000', 'description': 'Seasonal vegetables, temple style'},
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
                imageUrl: restaurant['image'] as String,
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
                          restaurant['name'] as String,
                          style: Theme.of(context).textTheme.headlineMedium,
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: AppColors.champagneGold.withValues(alpha: 0.2),
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Row(
                          children: [
                            const Icon(Icons.star, color: AppColors.champagneGold, size: 16),
                            const SizedBox(width: 4),
                            Text(
                              '${restaurant['rating']}',
                              style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                                color: AppColors.champagneGold,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ).animate().fadeIn(duration: 400.ms),
                  const SizedBox(height: 8),
                  Text(
                    restaurant['cuisine'] as String,
                    style: Theme.of(context).textTheme.bodyLarge?.copyWith(color: AppColors.sage),
                  ),
                  const SizedBox(height: 4),
                  Row(
                    children: [
                      const Icon(Icons.access_time, size: 16, color: AppColors.white60),
                      const SizedBox(width: 8),
                      Text(
                        restaurant['hours'] as String,
                        style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.white60),
                      ),
                    ],
                  ),
                  const SizedBox(height: 24),
                  Text(
                    restaurant['description'] as String,
                    style: Theme.of(context).textTheme.bodyLarge?.copyWith(height: 1.8),
                  ).animate(delay: 200.ms).fadeIn(),
                  const SizedBox(height: 32),
                  Text(
                    'Menu Highlights',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 300.ms).fadeIn(),
                  const SizedBox(height: 16),
                  ..._buildMenuItems(context, restaurant['menu'] as List),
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
                'itemType': 'restaurant',
                'itemId': restaurantId,
              }),
              child: const Text('Reserve a Table'),
            ),
          ),
        ),
      ).animate(delay: 800.ms).fadeIn().slideY(begin: 0.2, end: 0),
    );
  }

  List<Widget> _buildMenuItems(BuildContext context, List menuItems) {
    return menuItems.asMap().entries.map((entry) {
      final item = entry.value as Map<String, dynamic>;
      // FIX: The padding and its children are correctly closed before chaining the animation.
      return Padding(
        padding: const EdgeInsets.only(bottom: 16),
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: AppColors.charcoal,
            borderRadius: BorderRadius.circular(12),
          ),
          child: Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      item['name'] as String,
                      style: Theme.of(context).textTheme.titleSmall,
                    ),
                    const SizedBox(height: 4),
                    Text(
                      item['description'] as String,
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                  ],
                ),
              ),
              Text(
                item['price'] as String,
                style: Theme.of(context).textTheme.titleSmall?.copyWith(
                  color: AppColors.champagneGold,
                ),
              ),
            ],
          ),
        ), // End Container
      ).animate(delay: 400.ms).fadeIn().slideX(begin: -0.1, end: 0); // End Padding + Animation
    }).toList(); // FIX: The closing parenthesis for .map() is now correctly placed.
  }
}

