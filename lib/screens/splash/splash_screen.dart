import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_animate/flutter_animate.dart';

import '../../theme/app_colors.dart';
import '../../providers/auth_provider.dart';

class SplashScreen extends ConsumerStatefulWidget {
  const SplashScreen({super.key});

  @override
  ConsumerState<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends ConsumerState<SplashScreen> {
  @override
  void initState() {
    super.initState();
    _checkAuth();
  }

  Future<void> _checkAuth() async {
    await Future.delayed(const Duration(seconds: 2));
    if (!mounted) return;
    
    final authState = ref.read(authStateProvider);
    authState.whenData((user) {
      if (user != null) {
        context.go('/home');
      } else {
        context.go('/onboarding');
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(
              'AURA',
              style: Theme.of(context).textTheme.displayLarge?.copyWith(
                letterSpacing: 12,
                fontWeight: FontWeight.w300,
              ),
            ).animate().fadeIn(duration: 800.ms).scale(begin: const Offset(0.8, 0.8)),
            const SizedBox(height: 16),
            Text(
              'RETREATS',
              style: Theme.of(context).textTheme.titleMedium?.copyWith(
                letterSpacing: 8,
                color: AppColors.white60,
                fontWeight: FontWeight.w300,
              ),
            ).animate(delay: 400.ms).fadeIn(duration: 800.ms),
          ],
        ),
      ),
    );
  }
}
