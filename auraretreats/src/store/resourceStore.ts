import { create } from 'zustand';

export type RoomItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  size: number;
  occupancy: number;
  amenities: string[];
};

export type RestaurantItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  cuisine: string;
  price_range: string;
  rating: number;
  hours: string;
};

export type TreatmentItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  duration: number;
  price: number;
  benefits: string[];
};

export type ExperienceItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  duration: number;
  price: number;
  max_guests: number;
  highlights: string[];
};

export type BookingItem = {
  id: string;
  room_name: string;
  start_date: string;
  end_date: string;
  status: string;
  total: number;
};

const now = Date.now();
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const rooms: RoomItem[] = [
  {
    id: 'room_001',
    name: 'Deluxe Zen Suite',
    description: 'A serene retreat featuring traditional Japanese aesthetics with modern luxury amenities.',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
    price: 45000,
    size: 55,
    occupancy: 2,
    amenities: ['Onsen Access', 'Private Garden', 'King Bed', 'Minibar'],
  },
  {
    id: 'room_002',
    name: 'Traditional Tatami Room',
    description: 'Experience authentic Japanese hospitality in this meticulously designed tatami room.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    price: 35000,
    size: 45,
    occupancy: 2,
    amenities: ['Futon Bedding', 'Tea Ceremony Set', 'Garden View'],
  },
  {
    id: 'room_003',
    name: 'Garden Pavilion Suite',
    description: 'A luxurious pavilion overlooking our award-winning zen garden.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    price: 75000,
    size: 85,
    occupancy: 4,
    amenities: ['Private Onsen', 'Butler Service', 'Private Terrace', 'Dining Room'],
  },
  {
    id: 'room_004',
    name: 'Presidential Villa',
    description: 'The ultimate expression of luxury, featuring private onsen and mountain views.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    price: 150000,
    size: 150,
    occupancy: 6,
    amenities: ['Private Onsen', 'Chef Service', 'Spa Room', 'Helipad Access'],
  },
];

const restaurants: RestaurantItem[] = [
  {
    id: 'rest_001',
    name: 'Kaiseki Yu',
    description: 'Experience the pinnacle of Japanese culinary art with our seasonal kaiseki menu.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    cuisine: 'Japanese Fine Dining',
    price_range: '¥15,000 - ¥30,000',
    rating: 4.9,
    hours: '6:00 PM - 10:00 PM',
  },
  {
    id: 'rest_002',
    name: 'The Garden Terrace',
    description: 'Farm-to-table dining with ingredients from our organic gardens.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    cuisine: 'International',
    price_range: '¥8,000 - ¥15,000',
    rating: 4.7,
    hours: '7:00 AM - 11:00 AM',
  },
  {
    id: 'rest_003',
    name: 'Sake Lounge',
    description: 'An extensive collection of premium sake from renowned breweries.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80',
    cuisine: 'Sake Bar',
    price_range: '¥3,000 - ¥10,000',
    rating: 4.8,
    hours: '5:00 PM - 12:00 AM',
  },
];

const treatments: TreatmentItem[] = [
  {
    id: 'treat_001',
    name: 'Signature Zen Massage',
    description: 'A harmonious blend of traditional Japanese massage techniques.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
    duration: 90,
    price: 18000,
    benefits: ['Deep Relaxation', 'Muscle Relief', 'Improved Circulation'],
  },
  {
    id: 'treat_002',
    name: 'Hot Stone Therapy',
    description: 'Heated volcanic stones to melt away tension and restore balance.',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80',
    duration: 60,
    price: 15000,
    benefits: ['Stress Relief', 'Detoxification', 'Better Sleep'],
  },
  {
    id: 'treat_003',
    name: 'Traditional Facial',
    description: 'Rejuvenating facial using organic Japanese skincare products.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    duration: 60,
    price: 12000,
    benefits: ['Hydration', 'Anti-aging', 'Radiant Glow'],
  },
  {
    id: 'treat_004',
    name: 'Onsen Ritual',
    description: 'Authentic Japanese onsen experience with guided meditation.',
    image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80',
    duration: 120,
    price: 25000,
    benefits: ['Purification', 'Mental Clarity', 'Skin Health'],
  },
];

const experiences: ExperienceItem[] = [
  {
    id: 'exp_001',
    name: 'Traditional Tea Ceremony',
    description: 'Immerse yourself in the meditative art of Japanese tea ceremony.',
    image: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?w=800&q=80',
    duration: 90,
    price: 15000,
    max_guests: 4,
    highlights: ['Matcha Preparation', 'Zen Philosophy', 'Garden View'],
  },
  {
    id: 'exp_002',
    name: 'Zen Garden Meditation',
    description: 'Guided meditation in our tranquil zen garden.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    duration: 60,
    price: 12000,
    max_guests: 8,
    highlights: ['Breathing Techniques', 'Mindfulness', 'Nature Connection'],
  },
  {
    id: 'exp_003',
    name: 'Private Onsen Experience',
    description: 'Exclusive access to our private onsen with butler service.',
    image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80',
    duration: 120,
    price: 25000,
    max_guests: 2,
    highlights: ['Mineral-rich Water', 'Privacy', 'Refreshments'],
  },
  {
    id: 'exp_004',
    name: 'Calligraphy Workshop',
    description: 'Learn the elegant art of Japanese calligraphy.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80',
    duration: 120,
    price: 18000,
    max_guests: 6,
    highlights: ['Brush Techniques', 'Meditative Focus', 'Take Home Artwork'],
  },
  {
    id: 'exp_005',
    name: 'Sake Tasting Journey',
    description: 'Explore the nuanced world of premium Japanese sake.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80',
    duration: 90,
    price: 20000,
    max_guests: 8,
    highlights: ['5 Premium Sakes', 'Food Pairing', 'Expert Guide'],
  },
  {
    id: 'exp_006',
    name: 'Cooking Class',
    description: 'Master the techniques of traditional Japanese cuisine.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
    duration: 180,
    price: 28000,
    max_guests: 4,
    highlights: ['3-Course Meal', 'Local Ingredients', 'Recipe Book'],
  },
];

const upcomingBookings: BookingItem[] = [
  {
    id: 'booking_001',
    room_name: 'Deluxe Zen Suite',
    start_date: new Date(now + 7 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(now + 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Confirmed',
    total: 450000,
  },
];

const pastBookings: BookingItem[] = [
  {
    id: 'booking_002',
    room_name: 'Traditional Tatami Room',
    start_date: new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(now - 27 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Completed',
    total: 320000,
  },
];

export type ResourceState = {
  rooms: RoomItem[];
  restaurants: RestaurantItem[];
  treatments: TreatmentItem[];
  experiences: ExperienceItem[];
  upcomingBookings: BookingItem[];
  pastBookings: BookingItem[];
  loading: boolean;
  error: string | null;
  loadRooms: () => Promise<void>;
  loadRestaurants: () => Promise<void>;
  loadTreatments: () => Promise<void>;
  loadExperiences: () => Promise<void>;
  loadBookings: () => Promise<void>;
  getRoomById: (id: string) => RoomItem | undefined;
  getRestaurantById: (id: string) => RestaurantItem | undefined;
  getTreatmentById: (id: string) => TreatmentItem | undefined;
  getExperienceById: (id: string) => ExperienceItem | undefined;
  addBooking: (booking: BookingItem) => void;
};

export const useResourceStore = create<ResourceState>((set, get) => ({
  rooms: [],
  restaurants: [],
  treatments: [],
  experiences: [],
  upcomingBookings: [],
  pastBookings: [],
  loading: false,
  error: null,
  loadRooms: async () => {
    set({ loading: true, error: null });
    await delay(400);
    set({ rooms, loading: false });
  },
  loadRestaurants: async () => {
    set({ loading: true, error: null });
    await delay(400);
    set({ restaurants, loading: false });
  },
  loadTreatments: async () => {
    set({ loading: true, error: null });
    await delay(400);
    set({ treatments, loading: false });
  },
  loadExperiences: async () => {
    set({ loading: true, error: null });
    await delay(400);
    set({ experiences, loading: false });
  },
  loadBookings: async () => {
    set({ loading: true, error: null });
    await delay(400);
    set({ upcomingBookings, pastBookings, loading: false });
  },
  getRoomById: (id) => rooms.find((room) => room.id === id),
  getRestaurantById: (id) => restaurants.find((restaurant) => restaurant.id === id),
  getTreatmentById: (id) => treatments.find((treatment) => treatment.id === id),
  getExperienceById: (id) => experiences.find((experience) => experience.id === id),
  addBooking: (booking) => set((state) => ({ upcomingBookings: [booking, ...state.upcomingBookings] })),
}));
