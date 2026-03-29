import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:cached_network_image/cached_network_image.dart';
import 'package:intl/intl.dart';

import '../../theme/app_colors.dart';

class RoomDetailScreen extends StatefulWidget {
  final String roomId;

  const RoomDetailScreen({super.key, required this.roomId});

  @override
  State<RoomDetailScreen> createState() => _RoomDetailScreenState();
}

class _RoomDetailScreenState extends State<RoomDetailScreen> {
  DateTime? _startDate;
  DateTime? _endDate;
  int _guests = 1;

  void _showDatePicker() async {
    final picked = await showDateRangePicker(
      context: context,
      firstDate: DateTime.now(),
      lastDate: DateTime.now().add(const Duration(days: 365)),
      builder: (context, child) {
        return Theme(
          data: Theme.of(context).copyWith(
            colorScheme: const ColorScheme.dark(
              primary: AppColors.champagneGold,
              surface: AppColors.charcoal,
            ),
          ),
          child: child!,
        );
      },
    );
    if (picked != null) {
      setState(() {
        _startDate = picked.start;
        _endDate = picked.end;
      });
    }
  }

  void _bookNow() {
    if (_startDate == null || _endDate == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please select dates')),
      );
      return;
    }
    context.push('/booking/summary', extra: {
      'itemType': 'room',
      'itemId': widget.roomId,
      'startDate': _startDate,
      'endDate': _endDate,
      'guests': _guests,
    });
  }

  @override
  Widget build(BuildContext context) {
    final roomData = {
      'name': 'Deluxe Zen Suite',
      'description': 'A serene retreat featuring traditional Japanese aesthetics with modern luxury amenities. The room showcases natural materials, shoji screens, and panoramic views of our zen garden.',
      'image': 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
      'price': 45000,
      'size': 55,
      'occupancy': 2,
      'amenities': ['Onsen Access', 'Private Garden', 'King Bed', 'Minibar', 'Room Service', 'Free Wi-Fi', 'Air Conditioning', 'Safe'],
    };

    return Scaffold(
      backgroundColor: AppColors.deepBlack,
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            expandedHeight: 300,
            pinned: true,
            backgroundColor: AppColors.deepBlack,
            flexibleSpace: FlexibleSpaceBar(
              background: CachedNetworkImage(
                imageUrl: roomData['image'] as String,
                fit: BoxFit.cover,
                placeholder: (context, url) => Container(color: AppColors.charcoal),
                errorWidget: (context, url, error) => Container(color: AppColors.charcoal),
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Text(
                          roomData['name'] as String,
                          style: Theme.of(context).textTheme.headlineMedium,
                        ),
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(
                            '¥${roomData['price']}',
                            style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                              color: AppColors.champagneGold,
                            ),
                          ),
                          Text(
                            'per night',
                            style: Theme.of(context).textTheme.bodySmall,
                          ),
                        ],
                      ),
                    ],
                  ).animate().fadeIn(duration: 400.ms),
                  const SizedBox(height: 8),
                  Text(
                    '${roomData['size']}m² • Up to ${roomData['occupancy']} guests',
                    style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: AppColors.white60,
                    ),
                  ).animate(delay: 200.ms).fadeIn(),
                  const SizedBox(height: 24),
                  Text(
                    roomData['description'] as String,
                    style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                      height: 1.8,
                    ),
                  ).animate(delay: 300.ms).fadeIn(),
                  const SizedBox(height: 32),
                  Text(
                    'Amenities',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 400.ms).fadeIn(),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: (roomData['amenities'] as List).map((amenity) {
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                        decoration: BoxDecoration(
                          color: AppColors.charcoal,
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: Text(
                          amenity,
                          style: Theme.of(context).textTheme.bodySmall,
                        ),
                      );
                    }).toList(),
                  ).animate(delay: 500.ms).fadeIn(),
                  const SizedBox(height: 32),
                  Text(
                    'Select Dates',
                    style: Theme.of(context).textTheme.titleLarge,
                  ).animate(delay: 600.ms).fadeIn(),
                  const SizedBox(height: 16),
                  GestureDetector(
                    onTap: _showDatePicker,
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: AppColors.charcoal,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: AppColors.white10),
                      ),
                      child: Row(
                        children: [
                          const Icon(Icons.calendar_today, color: AppColors.champagneGold),
                          const SizedBox(width: 16),
                          Expanded(
                            child: Text(
                              _startDate != null && _endDate != null
                                  ? '${DateFormat('MMM d').format(_startDate!)} - ${DateFormat('MMM d').format(_endDate!)}'
                                  : 'Select check-in and check-out dates',
                              style: Theme.of(context).textTheme.bodyLarge,
                            ),
                          ),
                        ],
                      ),
                    ).animate(delay: 700.ms).fadeIn().slideX(begin: -0.1, end: 0),
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Text('Guests', style: Theme.of(context).textTheme.titleMedium),
                      const Spacer(),
                      IconButton(
                        icon: const Icon(Icons.remove_circle_outline, color: AppColors.white60),
                        onPressed: _guests > 1 ? () => setState(() => _guests--) : null,
                      ),
                      Text('$_guests', style: Theme.of(context).textTheme.titleMedium),
                      IconButton(
                        icon: const Icon(Icons.add_circle_outline, color: AppColors.champagneGold),
                        onPressed: _guests < (roomData['occupancy'] as int) ? () => setState(() => _guests++) : null,
                      ),
                    ],
                  ).animate(delay: 800.ms).fadeIn(),
                ],
              ),
            ),
          ),
        ],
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
              onPressed: _bookNow,
              child: const Text('Book Now'),
            ),
          ),
        ),
      ).animate(delay: 900.ms).fadeIn().slideY(begin: 0.2, end: 0),
    );
  }
}
