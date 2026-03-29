import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';
import 'package:intl/intl.dart';

import '../../theme/app_colors.dart';
import '../../providers/auth_provider.dart';
import '../../providers/bookings_provider.dart';

class HomeScreen extends ConsumerWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final authState = ref.watch(authStateProvider);
    final upcomingBookings = ref.watch(upcomingBookingsProvider);
    
    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            expandedHeight: 280,
            pinned: true,
            backgroundColor: AppColors.deepBlack,
            flexibleSpace: FlexibleSpaceBar(
              background: Stack(
                fit: StackFit.expand,
                children: [
                  CachedNetworkImage(
                    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
                    fit: BoxFit.cover,
                    placeholder: (context, url) => Container(color: AppColors.charcoal),
                    errorWidget: (context, url, error) => Container(color: AppColors.charcoal),
                  ),
                  Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [
                          AppColors.black60,
                          AppColors.deepBlack.withValues(alpha: 0.8),
                        ],
                      ),
                    ),
                  ),
                  Positioned(
                    bottom: 24,
                    left: 24,
                    right: 24,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Aura Retreats',
                          style: Theme.of(context).textTheme.displaySmall,
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Kyoto, Japan',
                          style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                            color: AppColors.white60,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            actions: [
              IconButton(
                icon: const Icon(Icons.person_outline),
                onPressed: () => context.push('/profile'),
              ),
              IconButton(
                icon: const Icon(Icons.notifications_outlined),
                onPressed: () {},
              ),
            ],
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  authState.when(
                    data: (user) => Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Welcome back,',
                          style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                            color: AppColors.white60,
                          ),
                        ).animate().fadeIn(duration: 400.ms),
                        const SizedBox(height: 4),
                        Text(
                          user?.userMetadata?['full_name'] ?? 'Guest',
                          style: Theme.of(context).textTheme.headlineMedium,
                        ).animate(delay: 200.ms).fadeIn(duration: 400.ms),
                      ],
                    ),
                    loading: () => const SizedBox.shrink(),
                    error: (_, __) => const SizedBox.shrink(),
                  ),
                  const SizedBox(height: 32),
                  upcomingBookings.when(
                    data: (bookings) {
                      if (bookings.isEmpty) return const SizedBox.shrink();
                      final booking = bookings.first;
                      return Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Upcoming Stay',
                            style: Theme.of(context).textTheme.titleMedium,
                          ).animate(delay: 300.ms).fadeIn(),
                          const SizedBox(height: 12),
                          GestureDetector(
                            onTap: () => context.push('/reservations'),
                            child: Container(
                              padding: const EdgeInsets.all(16),
                              decoration: BoxDecoration(
                                color: AppColors.charcoal,
                                borderRadius: BorderRadius.circular(12),
                                border: Border.all(
                                  color: AppColors.champagneGold.withValues(alpha: 0.3),
                                ),
                              ),
                              child: Row(
                                children: [
                                  ClipRRect(
                                    borderRadius: BorderRadius.circular(8),
                                    child: CachedNetworkImage(
                                      imageUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=200&q=80',
                                      width: 80,
                                      height: 80,
                                      fit: BoxFit.cover,
                                    ),
                                  ),
                                  const SizedBox(width: 16),
                                  Expanded(
                                    child: Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          booking['room_name'] ?? 'Deluxe Suite',
                                          style: Theme.of(context).textTheme.titleSmall,
                                        ),
                                        const SizedBox(height: 4),
                                        Text(
                                          '${DateFormat('MMM d').format(booking['start_date'] as DateTime)} - ${DateFormat('MMM d').format(booking['end_date'] as DateTime)}',
                                          style: Theme.of(context).textTheme.bodySmall,
                                        ),
                                        const SizedBox(height: 4),
                                        Container(
                                          padding: const EdgeInsets.symmetric(
                                            horizontal: 8,
                                            vertical: 2,
                                          ),
                                          decoration: BoxDecoration(
                                            color: AppColors.champagneGold.withValues(alpha: 0.2),
                                            borderRadius: BorderRadius.circular(4),
                                          ),
                                          child: Text(
                                            booking['status'] ?? 'Confirmed',
                                            style: Theme.of(context).textTheme.labelSmall?.copyWith(
                                              color: AppColors.champagneGold,
                                            ),
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                  const Icon(
                                    Icons.arrow_forward_ios,
                                    size: 16,
                                    color: AppColors.white40,
                                  ),
                                ],
                              ),
                            ).animate(delay: 400.ms).fadeIn().slideX(begin: -0.1, end: 0),
                          ),
                          const SizedBox(height: 32),
                        ],
                      );
                    },
                    loading: () => const SizedBox.shrink(),
                    error: (_, __) => const SizedBox.shrink(),
                  ),
                  Text(
                    'Experience Luxury',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 500.ms).fadeIn(),
                  const SizedBox(height: 16),
                ],
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: SizedBox(
              height: 200,
              child: ListView(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 24),
                children: [
                  _buildCategoryCard(
                    context,
                    'Rooms',
                    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80',
                    () => context.go('/rooms'),
                  ).animate(delay: 600.ms).fadeIn().slideX(begin: 0.2, end: 0),
                  const SizedBox(width: 16),
                  _buildCategoryCard(
                    context,
                    'Dining',
                    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
                    () => context.go('/dining'),
                  ).animate(delay: 700.ms).fadeIn().slideX(begin: 0.2, end: 0),
                  const SizedBox(width: 16),
                  _buildCategoryCard(
                    context,
                    'Spa',
                    'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80',
                    () => context.go('/spa'),
                  ).animate(delay: 800.ms).fadeIn().slideX(begin: 0.2, end: 0),
                  const SizedBox(width: 16),
                  _buildCategoryCard(
                    context,
                    'Experiences',
                    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80',
                    () => context.go('/experiences'),
                  ).animate(delay: 900.ms).fadeIn().slideX(begin: 0.2, end: 0),
                ],
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const SizedBox(height: 16),
                  Text(
                    'Featured Experiences',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 1000.ms).fadeIn(),
                  const SizedBox(height: 16),
                ],
              ),
            ),
          ),
          SliverList(
            delegate: SliverChildBuilderDelegate(
              (context, index) {
                final experiences = [
                  {
                    'id': '1',
                    'title': 'Traditional Tea Ceremony',
                    'image': 'https://images.unsplash.com/photo-1545048702-79362596cdc9?w=600&q=80',
                    'duration': '90 min',
                    'price': '¥15,000',
                  },
                  {
                    'id': '2',
                    'title': 'Zen Garden Meditation',
                    'image': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
                    'duration': '60 min',
                    'price': '¥12,000',
                  },
                  {
                    'id': '3',
                    'title': 'Private Onsen Experience',
                    'image': 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&q=80',
                    'duration': '120 min',
                    'price': '¥25,000',
                  },
                ];
                
                if (index >= experiences.length) return null;
                final exp = experiences[index];
                
                return Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
                  child: GestureDetector(
                    onTap: () => context.push('/experience/${exp['id']}'),
                    child: Container(
                      height: 120,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(12),
                        image: DecorationImage(
                          image: CachedNetworkImageProvider(exp['image']!),
                          fit: BoxFit.cover,
                        ),
                      ),
                      child: Container(
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(12),
                          gradient: LinearGradient(
                            begin: Alignment.topCenter,
                            end: Alignment.bottomCenter,
                            colors: [
                              Colors.transparent,
                              AppColors.black80,
                            ],
                          ),
                        ),
                        padding: const EdgeInsets.all(16),
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.end,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              exp['title']!,
                              style: Theme.of(context).textTheme.titleSmall,
                            ),
                            const SizedBox(height: 4),
                            Row(
                              children: [
                                Text(
                                  exp['duration']!,
                                  style: Theme.of(context).textTheme.bodySmall,
                                ),
                                const SizedBox(width: 16),
                                Text(
                                  exp['price']!,
                                  style: Theme.of(context).textTheme.bodySmall?.copyWith(
                                    color: AppColors.champagneGold,
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ).animate(delay: (1100 + index * 100).ms)
                        .fadeIn()
                        .slideY(begin: 0.2, end: 0),
                  ),
                );
              },
              childCount: 3,
            ),
          ),
          const SliverToBoxAdapter(
            child: SizedBox(height: 24),
          ),
        ],
      ),
    );
  }

  Widget _buildCategoryCard(
    BuildContext context,
    String title,
    String imageUrl,
    VoidCallback onTap,
  ) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 140,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(12),
          image: DecorationImage(
            image: CachedNetworkImageProvider(imageUrl),
            fit: BoxFit.cover,
          ),
        ),
        child: Container(
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(12),
            gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: [
                Colors.transparent,
                AppColors.black80,
              ],
            ),
          ),
          padding: const EdgeInsets.all(12),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.end,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: Theme.of(context).textTheme.titleSmall,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
