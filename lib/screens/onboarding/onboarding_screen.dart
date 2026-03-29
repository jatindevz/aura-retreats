import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';

import '../../theme/app_colors.dart';

class OnboardingScreen extends StatefulWidget {
  const OnboardingScreen({super.key});

  @override
  State<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends State<OnboardingScreen> {
  final PageController _pageController = PageController();
  int _currentPage = 0;

  final List<Map<String, String>> _pages = [
    {
      'title': 'Welcome to Aura',
      'subtitle': 'Your sanctuary of serenity awaits',
      'image': 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
    },
    {
      'title': 'Luxury Reimagined',
      'subtitle': 'Experience unparalleled elegance',
      'image': 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
    },
    {
      'title': 'Begin Your Journey',
      'subtitle': 'Book your transformative retreat',
      'image': 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    },
  ];

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  void _onPageChanged(int page) {
    setState(() {
      _currentPage = page;
    });
  }

  void _nextPage() {
    if (_currentPage < _pages.length - 1) {
      _pageController.nextPage(
        duration: const Duration(milliseconds: 400),
        curve: Curves.easeInOut,
      );
    } else {
      context.go('/login');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      body: Stack(
        children: [
          PageView.builder(
            controller: _pageController,
            onPageChanged: _onPageChanged,
            itemCount: _pages.length,
            itemBuilder: (context, index) {
              return Stack(
                fit: StackFit.expand,
                children: [
                  CachedNetworkImage(
                    imageUrl: _pages[index]['image']!,
                    fit: BoxFit.cover,
                    placeholder: (context, url) => Container(
                      color: AppColors.charcoal,
                    ),
                    errorWidget: (context, url, error) => Container(
                      color: AppColors.charcoal,
                    ),
                  ),
                  Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [
                          AppColors.black60,
                          AppColors.deepBlack.withValues(alpha: 0.9),
                        ],
                      ),
                    ),
                  ),
                ],
              );
            },
          ),
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.end,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.end,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          _pages[_currentPage]['title']!,
                          style: Theme.of(context).textTheme.displaySmall,
                        ).animate(key: ValueKey('title_$_currentPage')) // FIX: Unique key for Title
                            .fadeIn(duration: 400.ms)
                            .slideX(begin: -0.1, end: 0),
                        const SizedBox(height: 12),
                        Text(
                          _pages[_currentPage]['subtitle']!,
                          style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                            color: AppColors.white60,
                          ),
                        ).animate(key: ValueKey('subtitle_$_currentPage')) // FIX: Unique key for Subtitle
                            .fadeIn(delay: 200.ms, duration: 400.ms),
                      ],
                    ),
                  ),
                  const SizedBox(height: 48),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: List.generate(
                          _pages.length,
                              (index) => AnimatedContainer(
                            duration: const Duration(milliseconds: 300),
                            margin: const EdgeInsets.only(right: 8),
                            width: _currentPage == index ? 24 : 8,
                            height: 8,
                            decoration: BoxDecoration(
                              color: _currentPage == index
                                  ? AppColors.champagneGold
                                  : AppColors.white40,
                              borderRadius: BorderRadius.circular(4),
                            ),
                          ),
                        ),
                      ),
                      GestureDetector(
                        onTap: _nextPage,
                        child: Container(
                          width: 56,
                          height: 56,
                          decoration: BoxDecoration(
                            color: AppColors.champagneGold,
                            borderRadius: BorderRadius.circular(28),
                          ),
                          child: const Icon(
                            Icons.arrow_forward_ios,
                            color: AppColors.pureBlack,
                            size: 20,
                          ),
                        ).animate(key: ValueKey('button_$_currentPage')) // FIX: Unique key for Button
                            .scale(begin: const Offset(0.9, 0.9), duration: 200.ms),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
