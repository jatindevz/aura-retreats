import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../screens/splash/splash_screen.dart';
import '../screens/onboarding/onboarding_screen.dart';
import '../screens/auth/login_screen.dart';
import '../screens/auth/register_screen.dart';
import '../screens/home/home_screen.dart';
import '../screens/home/main_shell.dart';
import '../screens/rooms/rooms_screen.dart';
import '../screens/rooms/room_detail_screen.dart';
import '../screens/dining/dining_screen.dart';
import '../screens/dining/restaurant_detail_screen.dart';
import '../screens/spa/spa_screen.dart';
import '../screens/spa/treatment_detail_screen.dart';
import '../screens/experiences/experiences_screen.dart';
import '../screens/experiences/experience_detail_screen.dart';
import '../screens/booking/booking_summary_screen.dart';
import '../screens/booking/checkout_screen.dart';
import '../screens/booking/confirmation_screen.dart';
import '../screens/profile/profile_screen.dart';
import '../screens/profile/edit_profile_screen.dart';
import '../screens/profile/reservations_screen.dart';
import '../screens/settings/settings_screen.dart';
import '../providers/auth_provider.dart';

final _rootNavigatorKey = GlobalKey<NavigatorState>();
final _shellNavigatorKey = GlobalKey<NavigatorState>();

final routerProvider = Provider<GoRouter>((ref) {
  final authState = ref.watch(authStateProvider);
  
  return GoRouter(
    navigatorKey: _rootNavigatorKey,
    initialLocation: '/',
    debugLogDiagnostics: false,
    redirect: (context, state) {
      final isLoggedIn = authState.maybeWhen(
        data: (user) => user != null,
        orElse: () => false,
      );
      final isAuthRoute = state.matchedLocation == '/login' || 
                          state.matchedLocation == '/register' ||
                          state.matchedLocation == '/onboarding';
      
      if (!isLoggedIn && !isAuthRoute) {
        return '/onboarding';
      }
      
      if (isLoggedIn && isAuthRoute) {
        return '/home';
      }
      
      return null;
    },
    routes: [
      GoRoute(
        path: '/',
        builder: (context, state) => const SplashScreen(),
      ),
      GoRoute(
        path: '/onboarding',
        builder: (context, state) => const OnboardingScreen(),
      ),
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/register',
        builder: (context, state) => const RegisterScreen(),
      ),
      ShellRoute(
        navigatorKey: _shellNavigatorKey,
        builder: (context, state, child) => MainShell(child: child),
        routes: [
          GoRoute(
            path: '/home',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: HomeScreen(),
            ),
          ),
          GoRoute(
            path: '/rooms',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: RoomsScreen(),
            ),
          ),
          GoRoute(
            path: '/dining',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: DiningScreen(),
            ),
          ),
          GoRoute(
            path: '/spa',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: SpaScreen(),
            ),
          ),
          GoRoute(
            path: '/experiences',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: ExperiencesScreen(),
            ),
          ),
        ],
      ),
      GoRoute(
        path: '/room/:id',
        builder: (context, state) {
          final id = state.pathParameters['id']!;
          return RoomDetailScreen(roomId: id);
        },
      ),
      GoRoute(
        path: '/restaurant/:id',
        builder: (context, state) {
          final id = state.pathParameters['id']!;
          return RestaurantDetailScreen(restaurantId: id);
        },
      ),
      GoRoute(
        path: '/treatment/:id',
        builder: (context, state) {
          final id = state.pathParameters['id']!;
          return TreatmentDetailScreen(treatmentId: id);
        },
      ),
      GoRoute(
        path: '/experience/:id',
        builder: (context, state) {
          final id = state.pathParameters['id']!;
          return ExperienceDetailScreen(experienceId: id);
        },
      ),
      GoRoute(
        path: '/booking/summary',
        builder: (context, state) {
          final extra = state.extra as Map<String, dynamic>?;
          return BookingSummaryScreen(
            itemType: extra?['itemType'] ?? 'room',
            itemId: extra?['itemId'] ?? '',
          );
        },
      ),
      GoRoute(
        path: '/booking/checkout',
        builder: (context, state) {
          final extra = state.extra as Map<String, dynamic>?;
          return CheckoutScreen(
            itemType: extra?['itemType'] ?? 'room',
            itemId: extra?['itemId'] ?? '',
            startDate: extra?['startDate'] as DateTime?,
            endDate: extra?['endDate'] as DateTime?,
            guests: extra?['guests'] as int? ?? 1,
          );
        },
      ),
      GoRoute(
        path: '/booking/confirmation',
        builder: (context, state) {
          final extra = state.extra as Map<String, dynamic>?;
          return ConfirmationScreen(
            bookingId: extra?['bookingId'] as String? ?? '',
          );
        },
      ),
      GoRoute(
        path: '/profile',
        builder: (context, state) => const ProfileScreen(),
      ),
      GoRoute(
        path: '/profile/edit',
        builder: (context, state) => const EditProfileScreen(),
      ),
      GoRoute(
        path: '/reservations',
        builder: (context, state) => const ReservationsScreen(),
      ),
      GoRoute(
        path: '/settings',
        builder: (context, state) => const SettingsScreen(),
      ),
    ],
    errorBuilder: (context, state) => Scaffold(
      body: Center(
        child: Text('Page not found: ${state.error}'),
      ),
    ),
  );
});
