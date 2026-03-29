import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:uuid/uuid.dart';

import '../../theme/app_colors.dart';

class CheckoutScreen extends StatefulWidget {
  final String itemType;
  final String itemId;
  final DateTime? startDate;
  final DateTime? endDate;
  final int guests;

  const CheckoutScreen({
    super.key,
    required this.itemType,
    required this.itemId,
    this.startDate,
    this.endDate,
    required this.guests,
  });

  @override
  State<CheckoutScreen> createState() => _CheckoutScreenState();
}

class _CheckoutScreenState extends State<CheckoutScreen> {
  final _formKey = GlobalKey<FormState>();
  final _cardNumberController = TextEditingController();
  final _expiryController = TextEditingController();
  final _cvvController = TextEditingController();
  final _nameController = TextEditingController();
  bool _isProcessing = false;

  @override
  void dispose() {
    _cardNumberController.dispose();
    _expiryController.dispose();
    _cvvController.dispose();
    _nameController.dispose();
    super.dispose();
  }

  Future<void> _processPayment() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isProcessing = true);

    await Future.delayed(const Duration(seconds: 2));

    if (!mounted) return;

    final bookingId = const Uuid().v4();
    context.go('/booking/confirmation', extra: {'bookingId': bookingId});
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      appBar: AppBar(
        backgroundColor: AppColors.deepBlack,
        title: const Text('Payment'),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios),
          onPressed: () => context.pop(),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: AppColors.charcoal,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: AppColors.champagneGold.withValues(alpha: 0.3)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const Icon(Icons.credit_card, color: AppColors.champagneGold),
                        const SizedBox(width: 12),
                        Text(
                          'Pay with Card',
                          style: Theme.of(context).textTheme.titleMedium,
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Text(
                      'Total: ¥165,000',
                      style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                        color: AppColors.champagneGold,
                      ),
                    ),
                  ],
                ),
              ).animate().fadeIn(duration: 400.ms),
              const SizedBox(height: 32),
              Text(
                'Card Information',
                style: Theme.of(context).textTheme.titleLarge,
              ).animate(delay: 200.ms).fadeIn(),
              const SizedBox(height: 16),
              TextFormField(
                controller: _nameController,
                style: const TextStyle(color: AppColors.ivory),
                decoration: const InputDecoration(
                  labelText: 'Name on Card',
                  hintText: 'JOHN DOE',
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) return 'Please enter name';
                  return null;
                },
              ).animate(delay: 300.ms).fadeIn().slideX(begin: -0.1, end: 0),
              const SizedBox(height: 16),
              TextFormField(
                controller: _cardNumberController,
                keyboardType: TextInputType.number,
                style: const TextStyle(color: AppColors.ivory),
                decoration: const InputDecoration(
                  labelText: 'Card Number',
                  hintText: '4242 4242 4242 4242',
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) return 'Please enter card number';
                  if (value.replaceAll(' ', '').length < 16) return 'Invalid card number';
                  return null;
                },
              ).animate(delay: 400.ms).fadeIn().slideX(begin: -0.1, end: 0),
              const SizedBox(height: 16),
              Row(
                children: [
                  Expanded(
                    child: TextFormField(
                      controller: _expiryController,
                      keyboardType: TextInputType.number,
                      style: const TextStyle(color: AppColors.ivory),
                      decoration: const InputDecoration(
                        labelText: 'Expiry',
                        hintText: 'MM/YY',
                      ),
                      validator: (value) {
                        if (value == null || value.isEmpty) return 'Required';
                        return null;
                      },
                    ),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: TextFormField(
                      controller: _cvvController,
                      keyboardType: TextInputType.number,
                      obscureText: true,
                      style: const TextStyle(color: AppColors.ivory),
                      decoration: const InputDecoration(
                        labelText: 'CVV',
                        hintText: '123',
                      ),
                      validator: (value) {
                        if (value == null || value.isEmpty) return 'Required';
                        return null;
                      },
                    ),
                  ),
                ],
              ).animate(delay: 500.ms).fadeIn().slideX(begin: -0.1, end: 0),
              const SizedBox(height: 32),
              Text(
                'Billing Address',
                style: Theme.of(context).textTheme.titleLarge,
              ).animate(delay: 600.ms).fadeIn(),
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: AppColors.charcoal,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Column(
                  children: [
                    Row(
                      children: [
                        const Icon(Icons.location_on, size: 20, color: AppColors.white60),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Text(
                            'Aura Retreats\n123 Zen Garden Street\nKyoto, Japan 604-8001',
                            style: Theme.of(context).textTheme.bodyMedium,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ).animate(delay: 700.ms).fadeIn().slideX(begin: -0.1, end: 0),
              const SizedBox(height: 32),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: AppColors.sage.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppColors.sage.withValues(alpha: 0.3)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.lock, size: 20, color: AppColors.sage),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        'Your payment information is secure and encrypted',
                        style: Theme.of(context).textTheme.bodySmall?.copyWith(color: AppColors.sage),
                      ),
                    ),
                  ],
                ),
              ).animate(delay: 800.ms).fadeIn().slideX(begin: -0.1, end: 0),
            ],
          ),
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
              onPressed: _isProcessing ? null : _processPayment,
              child: _isProcessing
                  ? const SizedBox(
                      width: 24,
                      height: 24,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        color: AppColors.pureBlack,
                      ),
                    )
                  : const Text('Pay Now'),
            ),
          ),
        ),
      ).animate(delay: 900.ms).fadeIn().slideY(begin: 0.2, end: 0),
    );
  }
}
