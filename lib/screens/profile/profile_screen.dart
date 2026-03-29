import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_animate/flutter_animate.dart';

import '../../theme/app_colors.dart';
import '../../providers/auth_provider.dart';

class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final authState = ref.watch(authStateProvider);

    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      appBar: AppBar(
        backgroundColor: AppColors.deepBlack,
        title: const Text('Profile'),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios),
          onPressed: () => context.go('/home'),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            CircleAvatar(
              radius: 50,
              backgroundColor: AppColors.charcoal,
              child: authState.when(
                data: (user) => Text(
                  (user?.userMetadata?['full_name'] as String?)?.substring(0, 1).toUpperCase() ?? 'G',
                  style: Theme.of(context).textTheme.displaySmall?.copyWith(
                    color: AppColors.champagneGold,
                  ),
                ),
                loading: () => const CircularProgressIndicator(color: AppColors.champagneGold),
                error: (_, __) => const Icon(Icons.person, size: 50, color: AppColors.ivory),
              ),
            ).animate().scale(begin: const Offset(0.5, 0.5), duration: 400.ms),
            const SizedBox(height: 16),
            authState.when(
              data: (user) => Column(
                children: [
                  Text(
                    user?.userMetadata?['full_name'] ?? 'Guest',
                    style: Theme.of(context).textTheme.headlineSmall,
                  ),
                  const SizedBox(height: 4),
                  Text(
                    user?.email ?? '',
                    style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: AppColors.white60,
                    ),
                  ),
                ],
              ),
              loading: () => const SizedBox.shrink(),
              error: (_, __) => const SizedBox.shrink(),
            ).animate(delay: 200.ms).fadeIn(),
            const SizedBox(height: 32),
            _buildMenuItem(
              context,
              Icons.person_outline,
              'Edit Profile',
              () => context.push('/profile/edit'),
            ).animate(delay: 300.ms).fadeIn().slideX(begin: -0.1, end: 0),
            _buildMenuItem(
              context,
              Icons.calendar_today_outlined,
              'My Reservations',
              () => context.push('/reservations'),
            ).animate(delay: 400.ms).fadeIn().slideX(begin: -0.1, end: 0),
            _buildMenuItem(
              context,
              Icons.settings_outlined,
              'Settings',
              () => context.push('/settings'),
            ).animate(delay: 500.ms).fadeIn().slideX(begin: -0.1, end: 0),
            const Divider(color: AppColors.white10, height: 32),
            _buildMenuItem(
              context,
              Icons.logout,
              'Sign Out',
              () async {
                await ref.read(authNotifierProvider.notifier).signOut();
                if (context.mounted) {
                  context.go('/onboarding');
                }
              },
              color: AppColors.error,
            ).animate(delay: 600.ms).fadeIn().slideX(begin: -0.1, end: 0),
          ],
        ),
      ),
    );
  }

  Widget _buildMenuItem(
    BuildContext context,
    IconData icon,
    String title,
    VoidCallback onTap, {
    Color? color,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 16),
        child: Row(
          children: [
            Icon(icon, color: color ?? AppColors.ivory),
            const SizedBox(width: 16),
            Expanded(
              child: Text(
                title,
                style: Theme.of(context).textTheme.titleMedium?.copyWith(color: color),
              ),
            ),
            Icon(
              Icons.arrow_forward_ios,
              size: 16,
              color: color ?? AppColors.white40,
            ),
          ],
        ),
      ),
    );
  }
}
