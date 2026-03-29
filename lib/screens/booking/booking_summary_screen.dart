import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';
import 'package:intl/intl.dart';

import '../../theme/app_colors.dart';

class BookingSummaryScreen extends StatelessWidget {
  final String itemType;
  final String itemId;

  const BookingSummaryScreen({
    super.key,
    required this.itemType,
    required this.itemId,
  });

  @override
  Widget build(BuildContext context) {
    Map<String, dynamic> item = {};
    String imageUrl = '';
    String title = '';
    int price = 0;

    if (itemType == 'room') {
      item = {
        'name': 'Deluxe Zen Suite',
        'description': 'A serene retreat featuring traditional Japanese aesthetics',
        'start_date': DateTime.now().add(const Duration(days: 7)),
        'end_date': DateTime.now().add(const Duration(days: 10)),
        'guests': 2,
      };
      imageUrl = 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80';
      title = 'Deluxe Zen Suite';
      price = 45000 * 3;
    } else if (itemType == 'treatment') {
      item = {
        'name': 'Signature Zen Massage',
        'duration': 90,
      };
      imageUrl = 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80';
      title = 'Signature Zen Massage';
      price = 18000;
    } else if (itemType == 'experience') {
      item = {
        'name': 'Traditional Tea Ceremony',
        'duration': 90,
        'guests': 2,
      };
      imageUrl = 'https://images.unsplash.com/photo-1545048702-79362596cdc9?w=400&q=80';
      title = 'Traditional Tea Ceremony';
      price = 15000 * 2;
    } else {
      item = {'name': 'Kaiseki Yu'};
      imageUrl = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80';
      title = 'Kaiseki Yu';
      price = 50000;
    }

    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      appBar: AppBar(
        backgroundColor: AppColors.deepBlack,
        title: const Text('Booking Summary'),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios),
          onPressed: () => context.pop(),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: AppColors.charcoal,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Row(
                children: [
                  ClipRRect(
                    borderRadius: BorderRadius.circular(12),
                    child: CachedNetworkImage(
                      imageUrl: imageUrl,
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
                          title,
                          style: Theme.of(context).textTheme.titleMedium,
                        ),
                        if (itemType == 'room') ...[
                          const SizedBox(height: 4),
                          Text(
                            '${DateFormat('MMM d').format(item['start_date'] as DateTime)} - ${DateFormat('MMM d').format(item['end_date'] as DateTime)}',
                            style: Theme.of(context).textTheme.bodySmall,
                          ),
                          Text(
                            '${item['guests']} guests',
                            style: Theme.of(context).textTheme.bodySmall,
                          ),
                        ] else if (itemType == 'treatment' || itemType == 'experience') ...[
                          const SizedBox(height: 4),
                          Text(
                            '${item['duration']} minutes',
                            style: Theme.of(context).textTheme.bodySmall,
                          ),
                          Text(
                            '${item['guests']} guests',
                            style: Theme.of(context).textTheme.bodySmall,
                          ),
                        ],
                      ],
                    ),
                  ),
                ],
              ),
            ).animate().fadeIn(duration: 400.ms),
            const SizedBox(height: 32),
            Text(
              'Price Details',
              style: Theme.of(context).textTheme.titleLarge,
            ).animate(delay: 200.ms).fadeIn(),
            const SizedBox(height: 16),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: AppColors.charcoal,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Column(
                children: [
                  _buildPriceRow(context, 'Subtotal', '¥${price.toString()}'),
                  const Divider(color: AppColors.white10),
                  _buildPriceRow(context, 'Service Fee (10%)', '¥${(price * 0.1).round()}'),
                  const Divider(color: AppColors.white10),
                  _buildPriceRow(
                    context,
                    'Total',
                    '¥${(price * 1.1).round()}',
                    isTotal: true,
                  ),
                ],
              ),
            ).animate(delay: 300.ms).fadeIn().slideX(begin: -0.1, end: 0),
            const SizedBox(height: 32),
            Text(
              'Important Information',
              style: Theme.of(context).textTheme.titleLarge,
            ).animate(delay: 400.ms).fadeIn(),
            const SizedBox(height: 16),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: AppColors.charcoal,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _buildInfoRow(context, Icons.cancel, 'Free cancellation up to 48 hours before'),
                  const SizedBox(height: 12),
                  _buildInfoRow(context, Icons.schedule, 'Check-in from 3:00 PM'),
                  const SizedBox(height: 12),
                  _buildInfoRow(context, Icons.no_food, 'No pets allowed'),
                ],
              ),
            ).animate(delay: 500.ms).fadeIn().slideX(begin: -0.1, end: 0),
          ],
        ),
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
              onPressed: () => context.push('/booking/checkout', extra: {
                'itemType': itemType,
                'itemId': itemId,
                'startDate': item['start_date'],
                'endDate': item['end_date'],
                'guests': item['guests'] ?? 1,
              }),
              child: const Text('Proceed to Checkout'),
            ),
          ),
        ),
      ).animate(delay: 600.ms).fadeIn().slideY(begin: 0.2, end: 0),
    );
  }

  Widget _buildPriceRow(BuildContext context, String label, String value, {bool isTotal = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            label,
            style: isTotal
                ? Theme.of(context).textTheme.titleMedium
                : Theme.of(context).textTheme.bodyMedium,
          ),
          Text(
            value,
            style: isTotal
                ? Theme.of(context).textTheme.titleMedium?.copyWith(color: AppColors.champagneGold)
                : Theme.of(context).textTheme.bodyMedium,
          ),
        ],
      ),
    );
  }

  Widget _buildInfoRow(BuildContext context, IconData icon, String text) {
    return Row(
      children: [
        Icon(icon, size: 20, color: AppColors.white60),
        const SizedBox(width: 12),
        Expanded(
          child: Text(
            text,
            style: Theme.of(context).textTheme.bodyMedium,
          ),
        ),
      ],
    );
  }
}
