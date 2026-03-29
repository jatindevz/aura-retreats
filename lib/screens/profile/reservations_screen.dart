import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';
import 'package:intl/intl.dart';

import '../../theme/app_colors.dart';
import '../../providers/bookings_provider.dart';

class ReservationsScreen extends ConsumerWidget {
  const ReservationsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final upcomingAsync = ref.watch(upcomingBookingsProvider);
    final pastAsync = ref.watch(pastBookingsProvider);

    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      appBar: AppBar(
        backgroundColor: AppColors.deepBlack,
        title: const Text('My Reservations'),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios),
          onPressed: () => context.pop(),
        ),
      ),
      body: DefaultTabController(
        length: 2,
        child: Column(
          children: [
            Container(
              margin: const EdgeInsets.symmetric(horizontal: 24),
              decoration: BoxDecoration(
                color: AppColors.charcoal,
                borderRadius: BorderRadius.circular(12),
              ),
              child: TabBar(
                indicator: BoxDecoration(
                  color: AppColors.champagneGold,
                  borderRadius: BorderRadius.circular(12),
                ),
                labelColor: AppColors.pureBlack,
                unselectedLabelColor: AppColors.white60,
                indicatorSize: TabBarIndicatorSize.tab,
                dividerColor: Colors.transparent,
                tabs: const [
                  Tab(text: 'Upcoming'),
                  Tab(text: 'Past'),
                ],
              ),
            ),
            Expanded(
              child: TabBarView(
                children: [
                  upcomingAsync.when(
                    data: (bookings) {
                      if (bookings.isEmpty) {
                        return _buildEmptyState(context, 'No upcoming reservations');
                      }
                      return ListView.builder(
                        padding: const EdgeInsets.all(24),
                        itemCount: bookings.length,
                        itemBuilder: (context, index) {
                          final booking = bookings[index];
                          return _buildBookingCard(context, booking, index);
                        },
                      );
                    },
                    loading: () => const Center(
                      child: CircularProgressIndicator(color: AppColors.champagneGold),
                    ),
                    error: (_, __) => Center(
                      child: Text('Error loading reservations', style: TextStyle(color: AppColors.error)),
                    ),
                  ),
                  pastAsync.when(
                    data: (bookings) {
                      if (bookings.isEmpty) {
                        return _buildEmptyState(context, 'No past reservations');
                      }
                      return ListView.builder(
                        padding: const EdgeInsets.all(24),
                        itemCount: bookings.length,
                        itemBuilder: (context, index) {
                          final booking = bookings[index];
                          return _buildBookingCard(context, booking, index, isPast: true);
                        },
                      );
                    },
                    loading: () => const Center(
                      child: CircularProgressIndicator(color: AppColors.champagneGold),
                    ),
                    error: (_, __) => Center(
                      child: Text('Error loading reservations', style: TextStyle(color: AppColors.error)),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildEmptyState(BuildContext context, String message) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(
            Icons.calendar_today_outlined,
            size: 64,
            color: AppColors.white40,
          ),
          const SizedBox(height: 16),
          Text(
            message,
            style: Theme.of(context).textTheme.bodyLarge?.copyWith(
              color: AppColors.white60,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildBookingCard(BuildContext context, Map<String, dynamic> booking, int index, {bool isPast = false}) {
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.charcoal,
        borderRadius: BorderRadius.circular(16),
        border: isPast ? null : Border.all(color: AppColors.champagneGold.withValues(alpha: 0.3)),
      ),
      child: Row(
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(12),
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
                  booking['room_name'] as String,
                  style: Theme.of(context).textTheme.titleSmall,
                ),
                const SizedBox(height: 4),
                Text(
                  '${DateFormat('MMM d').format(booking['start_date'] as DateTime)} - ${DateFormat('MMM d').format(booking['end_date'] as DateTime)}',
                  style: Theme.of(context).textTheme.bodySmall,
                ),
                const SizedBox(height: 4),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                  decoration: BoxDecoration(
                    color: _getStatusColor(booking['status'] as String).withValues(alpha: 0.2),
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: Text(
                    booking['status'] as String,
                    style: Theme.of(context).textTheme.labelSmall?.copyWith(
                      color: _getStatusColor(booking['status'] as String),
                    ),
                  ),
                ),
              ],
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(
                '¥${booking['total']}',
                style: Theme.of(context).textTheme.titleSmall?.copyWith(
                  color: AppColors.champagneGold,
                ),
              ),
            ],
          ),
        ],
      ),
    ).animate(delay: (index * 100).ms).fadeIn().slideX(begin: 0.1, end: 0);
  }

  Color _getStatusColor(String status) {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return AppColors.sage;
      case 'completed':
        return AppColors.white60;
      case 'cancelled':
        return AppColors.error;
      default:
        return AppColors.champagneGold;
    }
  }
}
