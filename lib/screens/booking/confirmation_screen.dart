import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';

import '../../theme/app_colors.dart';

class ConfirmationScreen extends StatelessWidget {
  final String bookingId;

  const ConfirmationScreen({super.key, required this.bookingId});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(
                width: 100,
                height: 100,
                decoration: BoxDecoration(
                  color: AppColors.sage.withValues(alpha: 0.2),
                  borderRadius: BorderRadius.circular(50),
                ),
                child: const Icon(
                  Icons.check,
                  size: 50,
                  color: AppColors.sage,
                ),
              ).animate().scale(begin: const Offset(0, 0), duration: 600.ms, curve: Curves.elasticOut),
              const SizedBox(height: 32),
              Text(
                'Booking Confirmed',
                style: Theme.of(context).textTheme.headlineMedium,
              ).animate(delay: 300.ms).fadeIn(),
              const SizedBox(height: 12),
              Text(
                'Your reservation has been successfully completed',
                style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                  color: AppColors.white60,
                ),
                textAlign: TextAlign.center,
              ).animate(delay: 400.ms).fadeIn(),
              const SizedBox(height: 32),
              Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: AppColors.charcoal,
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Column(
                  children: [
                    _buildDetailRow(context, 'Booking ID', bookingId.substring(0, 8).toUpperCase()),
                    const Divider(color: AppColors.white10),
                    _buildDetailRow(context, 'Status', 'Confirmed'),
                    const Divider(color: AppColors.white10),
                    _buildDetailRow(context, 'Confirmation sent to', 'your@email.com'),
                  ],
                ),
              ).animate(delay: 500.ms).fadeIn().slideY(begin: 0.2, end: 0),
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: AppColors.champagneGold.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppColors.champagneGold.withValues(alpha: 0.3)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.info_outline, color: AppColors.champagneGold, size: 20),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        'A confirmation email has been sent to your email address',
                        style: Theme.of(context).textTheme.bodySmall?.copyWith(
                          color: AppColors.champagneGold,
                        ),
                      ),
                    ),
                  ],
                ),
              ).animate(delay: 600.ms).fadeIn().slideY(begin: 0.2, end: 0),
              const Spacer(),
              SizedBox(
                width: double.infinity,
                height: 56,
                child: ElevatedButton(
                  onPressed: () => context.go('/home'),
                  child: const Text('Return to Home'),
                ),
              ).animate(delay: 700.ms).fadeIn().slideY(begin: 0.2, end: 0),
              const SizedBox(height: 16),
              TextButton(
                onPressed: () => context.push('/reservations'),
                child: const Text('View My Reservations'),
              ).animate(delay: 800.ms).fadeIn(),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildDetailRow(BuildContext context, String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            label,
            style: Theme.of(context).textTheme.bodyMedium?.copyWith(
              color: AppColors.white60,
            ),
          ),
          Text(
            value,
            style: Theme.of(context).textTheme.bodyMedium?.copyWith(
              fontWeight: FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }
}
