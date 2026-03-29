import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';

import '../../theme/app_colors.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      appBar: AppBar(
        backgroundColor: AppColors.deepBlack,
        title: const Text('Settings'),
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
            Text(
              'App Settings',
              style: Theme.of(context).textTheme.titleLarge,
            ).animate().fadeIn(duration: 400.ms),
            const SizedBox(height: 16),
            Container(
              decoration: BoxDecoration(
                color: AppColors.charcoal,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Column(
                children: [
                  _buildSettingItem(
                    context,
                    Icons.dark_mode_outlined,
                    'Dark Mode',
                    trailing: Switch(
                      value: true,
                      onChanged: (value) {},
                      activeThumbColor: AppColors.champagneGold,
                    ),
                  ),
                  const Divider(color: AppColors.white10, height: 1),
                  _buildSettingItem(
                    context,
                    Icons.notifications_outlined,
                    'Notifications',
                    onTap: () {},
                  ),
                  const Divider(color: AppColors.white10, height: 1),
                  _buildSettingItem(
                    context,
                    Icons.language,
                    'Language',
                    subtitle: 'English',
                    onTap: () {},
                  ),
                  const Divider(color: AppColors.white10, height: 1),
                  _buildSettingItem(
                    context,
                    Icons.attach_money,
                    'Currency',
                    subtitle: 'JPY (¥)',
                    onTap: () {},
                  ),
                ],
              ),
            ).animate(delay: 200.ms).fadeIn().slideX(begin: -0.1, end: 0),
            const SizedBox(height: 32),
            Text(
              'Support',
              style: Theme.of(context).textTheme.titleLarge,
            ).animate(delay: 300.ms).fadeIn(),
            const SizedBox(height: 16),
            Container(
              decoration: BoxDecoration(
                color: AppColors.charcoal,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Column(
                children: [
                  _buildSettingItem(
                    context,
                    Icons.help_outline,
                    'Help Center',
                    onTap: () {},
                  ),
                  const Divider(color: AppColors.white10, height: 1),
                  _buildSettingItem(
                    context,
                    Icons.chat_bubble_outline,
                    'Contact Us',
                    onTap: () {},
                  ),
                  const Divider(color: AppColors.white10, height: 1),
                  _buildSettingItem(
                    context,
                    Icons.star_outline,
                    'Rate the App',
                    onTap: () {},
                  ),
                ],
              ),
            ).animate(delay: 400.ms).fadeIn().slideX(begin: -0.1, end: 0),
            const SizedBox(height: 32),
            Text(
              'About',
              style: Theme.of(context).textTheme.titleLarge,
            ).animate(delay: 500.ms).fadeIn(),
            const SizedBox(height: 16),
            Container(
              decoration: BoxDecoration(
                color: AppColors.charcoal,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Column(
                children: [
                  _buildSettingItem(
                    context,
                    Icons.info_outline,
                    'Version',
                    subtitle: '1.0.0',
                  ),
                  const Divider(color: AppColors.white10, height: 1),
                  _buildSettingItem(
                    context,
                    Icons.description_outlined,
                    'Terms of Service',
                    onTap: () {},
                  ),
                  const Divider(color: AppColors.white10, height: 1),
                  _buildSettingItem(
                    context,
                    Icons.privacy_tip_outlined,
                    'Privacy Policy',
                    onTap: () {},
                  ),
                ],
              ),
            ).animate(delay: 600.ms).fadeIn().slideX(begin: -0.1, end: 0),
          ],
        ),
      ),
    );
  }

  Widget _buildSettingItem(
    BuildContext context,
    IconData icon,
    String title, {
    String? subtitle,
    Widget? trailing,
    VoidCallback? onTap,
  }) {
    return GestureDetector(
      onTap: onTap,
      behavior: HitTestBehavior.opaque,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        child: Row(
          children: [
            Icon(icon, color: AppColors.ivory),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    style: Theme.of(context).textTheme.bodyLarge,
                  ),
                  if (subtitle != null) ...[
                    const SizedBox(height: 2),
                    Text(
                      subtitle,
                      style: Theme.of(context).textTheme.bodySmall?.copyWith(
                        color: AppColors.white60,
                      ),
                    ),
                  ],
                ],
              ),
            ),
            if (trailing != null)
              trailing
            else if (onTap != null)
              const Icon(Icons.arrow_forward_ios, size: 16, color: AppColors.white40),
          ],
        ),
      ),
    );
  }
}
