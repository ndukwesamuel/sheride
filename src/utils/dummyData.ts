// export const RIDER = {
//   id: 'rider_001', name: 'Chidinma Okonkwo', firstName: 'Chidinma',
//   phone: '+234 801 234 5678', email: 'chidinma@email.com',
//   initials: 'CO', rating: 4.9, totalRides: 47,
// };
// export const NEARBY_DRIVERS = [
//   { id: 'drv_001', name: 'Amina Fashola', initials: 'AF', phone: '+234 802 987 6543', rating: 4.97, trips: 312, vehicle: 'Toyota Camry', plate: 'ABC 234 LA', isTop: true, latitude: 6.4285, longitude: 3.4259, eta: 4 },
//   { id: 'drv_002', name: 'Fatima Bello',  initials: 'FB', phone: '+234 803 456 7890', rating: 4.88, trips: 198, vehicle: 'Honda Accord',  plate: 'XYZ 789 LA', isTop: false, latitude: 6.4301, longitude: 3.4228, eta: 7 },
// ];
// export const ACTIVE_DRIVER = NEARBY_DRIVERS[0];
// export const HOME_LOCATION = { latitude: 6.4281, longitude: 3.4219, latitudeDelta: 0.01, longitudeDelta: 0.01, address: 'Victoria Island, Lagos' };
// export const SEARCH_SUGGESTIONS = [
//   { id: '1', icon: '🛍️', name: 'Ikeja City Mall',          address: 'Obafemi Awolowo Way, Ikeja', latitude: 6.5897, longitude: 3.3475 },
//   { id: '2', icon: '✈️', name: 'Murtala Muhammed Airport', address: 'Airport Road, Ikeja',         latitude: 6.5775, longitude: 3.3212 },
//   { id: '3', icon: '🏖️', name: 'Lekki Phase 1 Gate',       address: 'Lekki-Epe Expressway',        latitude: 6.4481, longitude: 3.5265 },
//   { id: '4', icon: '🛒', name: 'Shoprite Sangotedo',        address: 'Ajah, Sangotedo',             latitude: 6.4657, longitude: 3.5721 },
//   { id: '5', icon: '🏨', name: 'Eko Hotel & Suites',        address: 'Adetokunbo Ademola St, VI',   latitude: 6.4385, longitude: 3.4170 },
// ];
// export const RIDE_TYPES = [
//   { id: 'solo', name: 'SheSolo', icon: '🚗', description: 'Private ride, just you',   eta: 4, baseFare: 800,  pricePerKm: 150, serviceFee: 200, badge: 'Popular'  },
//   { id: 'pool', name: 'ShePool', icon: '🚌', description: 'Share with women only',    eta: 8, baseFare: 500,  pricePerKm: 80,  serviceFee: 100, badge: 'Save 50%' },
//   { id: 'lux',  name: 'SheLux',  icon: '💎', description: 'Premium comfort & luxury', eta: 3, baseFare: 1500, pricePerKm: 280, serviceFee: 400, badge: 'Premium'  },
// ];
// export const ACTIVE_RIDE = {
//   id: 'ride_001', rideType: 'SheSolo',
//   from: 'Victoria Island, Lagos', fromLatitude: 6.4281, fromLongitude: 3.4219,
//   to: 'Ikeja City Mall', toLatitude: 6.5897, toLongitude: 3.3475,
//   distanceKm: 12.4, durationMin: 28, fare: 2400, baseFare: 800, distanceFare: 1350, serviceFee: 250,
//   driver: NEARBY_DRIVERS[0], eta: 4,
// };
// export const RIDE_HISTORY = [
//   { id: 'r1', driverName: 'Amina Fashola', initials: 'AF', date: 'Today',      time: '9:22 AM',  from: 'Victoria Island', to: 'Ikeja City Mall', fare: 2400, km: 12.4, rideType: 'SheSolo', status: 'completed' },
//   { id: 'r2', driverName: 'Fatima Bello',  initials: 'FB', date: 'Yesterday',  time: '7:15 PM',  from: 'Balogun Market',  to: 'Victoria Island', fare: 1850, km: 5.4,  rideType: 'SheSolo', status: 'completed' },
//   { id: 'r3', driverName: 'Grace Adeyemi', initials: 'GA', date: 'Mon, Jun 9', time: '2:10 PM',  from: 'Ikeja GRA',       to: 'Airport',         fare: 0,    km: 6.2,  rideType: 'SheSolo', status: 'cancelled' },
//   { id: 'r4', driverName: 'Ngozi Obi',     initials: 'NO', date: 'Sun, Jun 8', time: '10:45 AM', from: 'Ajah',            to: 'Sangotedo Mall',  fare: 980,  km: 3.1,  rideType: 'ShePool', status: 'completed' },
// ];
// export const WALLET = { balance: 12500, currency: '₦' };
// export const TRANSACTIONS = [
//   { id: 'tx1', icon: '🚗', type: 'debit'  as const, label: 'Ride — Ikeja City Mall', date: 'Today 9:22 AM',     amount: 2400 },
//   { id: 'tx2', icon: '➕', type: 'credit' as const, label: 'Wallet Top-up',          date: 'Yesterday 6:00 PM', amount: 5000 },
//   { id: 'tx3', icon: '🚗', type: 'debit'  as const, label: 'Ride — Victoria Island', date: 'Yesterday 7:15 PM', amount: 1850 },
//   { id: 'tx4', icon: '🎁', type: 'credit' as const, label: 'Referral Bonus',         date: 'Mon 12:00 PM',      amount: 500  },
//   { id: 'tx5', icon: '🚗', type: 'debit'  as const, label: 'Ride — Sangotedo',       date: 'Sun 10:45 AM',      amount: 980  },
// ];
// export const EMERGENCY_CONTACTS = [
//   { id: 'ec1', name: 'Ngozi Okonkwo',  relation: 'Mother', phone: '+234 803 456 7890', isPrimary: true  },
//   { id: 'ec2', name: 'Adaeze Okonkwo', relation: 'Sister', phone: '+234 807 654 3210', isPrimary: false },
// ];
// export const NOTIFICATIONS = [
//   { id: 'n1', icon: '🎉', title: 'Ride completed!',       body: 'Your ride to Ikeja City Mall is done. Total: ₦2,400.', time: 'Just now',   unread: true  },
//   { id: 'n2', icon: '🚗', title: 'Amina is 2 min away',  body: 'Your driver is approaching Victoria Island pickup.',    time: '10 min ago', unread: true  },
//   { id: 'n3', icon: '💳', title: 'Top-up successful',    body: '₦5,000 added to your wallet.',                         time: 'Yesterday',  unread: false },
//   { id: 'n4', icon: '🎁', title: '₦500 referral bonus!', body: 'Your friend Kemi joined SheDrive using your code.',    time: 'Mon',        unread: false },
// ];
// export const ONBOARDING_SLIDES = [
//   { id: 1, emoji: '🚗', title: 'Female Drivers Only',  subtitle: 'Every SheDrive driver is verified female, trained and background-checked.' },
//   { id: 2, emoji: '📍', title: 'Live Trip Tracking',   subtitle: 'Share your real-time location with trusted contacts every ride.'           },
//   { id: 3, emoji: '🛡️', title: 'One-Tap SOS',          subtitle: 'Instantly alert emergency contacts with your exact location.'              },
// ];
// export const DEMO_OTP = '123456';
// export const DRIVER = {
//   id: 'drv_001', name: 'Amina Fashola', initials: 'AF',
//   phone: '+234 802 987 6543', email: 'amina@email.com', rating: 4.97, totalTrips: 312,
//   vehicle: { make: 'Toyota', model: 'Camry', year: 2019, color: 'Silver', plate: 'ABC 234 LA', hasAC: true },
//   documents: [
//     { id: 'd1', name: "Driver's Licence",  expiry: 'Jan 2027', status: 'verified' },
//     { id: 'd2', name: 'Vehicle Papers',    expiry: 'Mar 2026', status: 'verified' },
//     { id: 'd3', name: 'Vehicle Insurance', expiry: 'Dec 2025', status: 'verified' },
//     { id: 'd4', name: 'NIN (National ID)', expiry: 'N/A',      status: 'verified' },
//   ],
// };
// export const DRIVER_EARNINGS = {
//   today: 18400, thisWeek: 86400, lastWeek: 71200, todayTrips: 12,
//   weeklyChart: [
//     { day: 'Mon', amount: 9200  }, { day: 'Tue', amount: 14500 },
//     { day: 'Wed', amount: 11000 }, { day: 'Thu', amount: 19800 },
//     { day: 'Fri', amount: 22400 }, { day: 'Sat', amount: 17100 },
//     { day: 'Sun', amount: 18400 },
//   ],
// };


export const RIDER = {
  id: 'rider_001', name: 'Chidinma Okonkwo', firstName: 'Chidinma',
  phone: '+234 801 234 5678', email: 'chidinma@email.com',
  initials: 'CO', rating: 4.9, totalRides: 47,
};
export const NEARBY_DRIVERS = [
  { id: 'drv_001', name: 'Amina Fashola', initials: 'AF', phone: '+234 802 987 6543', rating: 4.97, trips: 312, vehicle: 'Toyota Camry', plate: 'ABC 234 LA', isTop: true, latitude: 6.4285, longitude: 3.4259, eta: 4 },
  { id: 'drv_002', name: 'Fatima Bello',  initials: 'FB', phone: '+234 803 456 7890', rating: 4.88, trips: 198, vehicle: 'Honda Accord',  plate: 'XYZ 789 LA', isTop: false, latitude: 6.4301, longitude: 3.4228, eta: 7 },
];
export const ACTIVE_DRIVER = NEARBY_DRIVERS[0];
export const HOME_LOCATION = { latitude: 6.4281, longitude: 3.4219, latitudeDelta: 0.01, longitudeDelta: 0.01, address: 'Victoria Island, Lagos' };
export const SEARCH_SUGGESTIONS = [
  { id: '1', icon: '🛍️', name: 'Ikeja City Mall',          address: 'Obafemi Awolowo Way, Ikeja', latitude: 6.5897, longitude: 3.3475 },
  { id: '2', icon: '✈️', name: 'Murtala Muhammed Airport', address: 'Airport Road, Ikeja',         latitude: 6.5775, longitude: 3.3212 },
  { id: '3', icon: '🏖️', name: 'Lekki Phase 1 Gate',       address: 'Lekki-Epe Expressway',        latitude: 6.4481, longitude: 3.5265 },
  { id: '4', icon: '🛒', name: 'Shoprite Sangotedo',        address: 'Ajah, Sangotedo',             latitude: 6.4657, longitude: 3.5721 },
  { id: '5', icon: '🏨', name: 'Eko Hotel & Suites',        address: 'Adetokunbo Ademola St, VI',   latitude: 6.4385, longitude: 3.4170 },
];
export const RIDE_TYPES = [
  { id: 'solo', name: 'SheSolo', icon: '🚗', description: 'Private ride, just you',   eta: 4, baseFare: 800,  pricePerKm: 150, serviceFee: 200, badge: 'Popular'  },
  { id: 'pool', name: 'ShePool', icon: '🚌', description: 'Share with women only',    eta: 8, baseFare: 500,  pricePerKm: 80,  serviceFee: 100, badge: 'Save 50%' },
  { id: 'lux',  name: 'SheLux',  icon: '💎', description: 'Premium comfort & luxury', eta: 3, baseFare: 1500, pricePerKm: 280, serviceFee: 400, badge: 'Premium'  },
];
export const ACTIVE_RIDE = {
  id: 'ride_001', rideType: 'SheSolo',
  from: 'Victoria Island, Lagos', fromLatitude: 6.4281, fromLongitude: 3.4219,
  to: 'Ikeja City Mall', toLatitude: 6.5897, toLongitude: 3.3475,
  distanceKm: 12.4, durationMin: 28, fare: 2400, baseFare: 800, distanceFare: 1350, serviceFee: 250,
  driver: NEARBY_DRIVERS[0], eta: 4,
};
export const RIDE_HISTORY = [
  { id: 'r1', driverName: 'Amina Fashola', initials: 'AF', date: 'Today',      time: '9:22 AM',  from: 'Victoria Island', to: 'Ikeja City Mall', fare: 2400, km: 12.4, rideType: 'SheSolo', status: 'completed' },
  { id: 'r2', driverName: 'Fatima Bello',  initials: 'FB', date: 'Yesterday',  time: '7:15 PM',  from: 'Balogun Market',  to: 'Victoria Island', fare: 1850, km: 5.4,  rideType: 'SheSolo', status: 'completed' },
  { id: 'r3', driverName: 'Grace Adeyemi', initials: 'GA', date: 'Mon, Jun 9', time: '2:10 PM',  from: 'Ikeja GRA',       to: 'Airport',         fare: 0,    km: 6.2,  rideType: 'SheSolo', status: 'cancelled' },
  { id: 'r4', driverName: 'Ngozi Obi',     initials: 'NO', date: 'Sun, Jun 8', time: '10:45 AM', from: 'Ajah',            to: 'Sangotedo Mall',  fare: 980,  km: 3.1,  rideType: 'ShePool', status: 'completed' },
];
export const WALLET = { balance: 12500, currency: '₦' };
export const TRANSACTIONS = [
  { id: 'tx1', icon: '🚗', type: 'debit'  as const, label: 'Ride — Ikeja City Mall', date: 'Today 9:22 AM',     amount: 2400 },
  { id: 'tx2', icon: '➕', type: 'credit' as const, label: 'Wallet Top-up',          date: 'Yesterday 6:00 PM', amount: 5000 },
  { id: 'tx3', icon: '🚗', type: 'debit'  as const, label: 'Ride — Victoria Island', date: 'Yesterday 7:15 PM', amount: 1850 },
  { id: 'tx4', icon: '🎁', type: 'credit' as const, label: 'Referral Bonus',         date: 'Mon 12:00 PM',      amount: 500  },
  { id: 'tx5', icon: '🚗', type: 'debit'  as const, label: 'Ride — Sangotedo',       date: 'Sun 10:45 AM',      amount: 980  },
];
export const EMERGENCY_CONTACTS = [
  { id: 'ec1', name: 'Ngozi Okonkwo',  relation: 'Mother', phone: '+234 803 456 7890', isPrimary: true  },
  { id: 'ec2', name: 'Adaeze Okonkwo', relation: 'Sister', phone: '+234 807 654 3210', isPrimary: false },
];
export const NOTIFICATIONS = [
  { id: 'n1', icon: '🎉', bg: 'pink',   title: 'Ride completed!',       body: 'Your ride to Ikeja City Mall is done. Total: ₦2,400.', time: 'Just now',   unread: true  },
  { id: 'n2', icon: '🚗', bg: 'purple', title: 'Amina is 2 min away',  body: 'Your driver is approaching Victoria Island pickup.',    time: '10 min ago', unread: true  },
  { id: 'n3', icon: '💳', bg: 'amber',  title: 'Top-up successful',    body: '₦5,000 added to your wallet.',                         time: 'Yesterday',  unread: false },
  { id: 'n4', icon: '🎁', bg: 'green',  title: '₦500 referral bonus!', body: 'Your friend Kemi joined SheDrive using your code.',    time: 'Mon',        unread: false },
];
export const ONBOARDING_SLIDES = [
  { id: 1, emoji: '🚗', title: 'Female Drivers Only',  subtitle: 'Every SheDrive driver is verified female, trained and background-checked.' },
  { id: 2, emoji: '📍', title: 'Live Trip Tracking',   subtitle: 'Share your real-time location with trusted contacts every ride.'           },
  { id: 3, emoji: '🛡️', title: 'One-Tap SOS',          subtitle: 'Instantly alert emergency contacts with your exact location.'              },
];
export const DEMO_OTP = '123456';

export const FAQS = [
  { id: 'f1', question: 'How do I cancel a ride?',        answer: 'You can cancel for free within 2 minutes of booking. After that, a small fee may apply.' },
  { id: 'f2', question: 'How does SOS work?',              answer: 'Tapping SOS alerts your emergency contacts with your live GPS location instantly.' },
  { id: 'f3', question: 'How are drivers verified female?',answer: 'All drivers submit a government ID and undergo manual verification before activation.' },
  { id: 'f4', question: 'Why was my payment declined?',    answer: 'Check your card details or try using your SheDrive wallet balance instead.' },
  { id: 'f5', question: 'How do I get a refund?',          answer: 'Refunds for cancelled rides are processed within 24-48 hours to your wallet.' },
];
export const DRIVER_TRIP_HISTORY = [
  { id: 'dt1', riderName: 'Chidinma O.', initials: 'CO', route: 'VI → Ikeja City Mall', time: 'Today 9:22 AM',     earn: 2040, rideType: 'SheSolo' },
  { id: 'dt2', riderName: 'Funmi A.',    initials: 'FA', route: 'Ajah → Sangotedo',     time: 'Today 8:00 AM',     earn: 1275, rideType: 'ShePool' },
  { id: 'dt3', riderName: 'Ngozi B.',    initials: 'NB', route: 'Ikeja → GRA',          time: 'Yesterday 5:45 PM', earn: 3060, rideType: 'SheLux'  },
  { id: 'dt4', riderName: 'Bisi K.',     initials: 'BK', route: 'Lekki → Airport',      time: 'Yesterday 2:00 PM', earn: 4250, rideType: 'SheLux'  },
  { id: 'dt5', riderName: 'Tayo M.',     initials: 'TM', route: 'Yaba → Surulere',      time: 'Mon 11:30 AM',      earn: 950,  rideType: 'ShePool' },
];

export const DRIVER = {
  id: 'drv_001', name: 'Amina Fashola', initials: 'AF',
  phone: '+234 802 987 6543', email: 'amina@email.com', rating: 4.97, totalTrips: 312,
  vehicle: { make: 'Toyota', model: 'Camry', year: 2019, color: 'Silver', plate: 'ABC 234 LA', hasAC: true },
  documents: [
    { id: 'd1', name: "Driver's Licence",  expiry: 'Jan 2027', status: 'verified' },
    { id: 'd2', name: 'Vehicle Papers',    expiry: 'Mar 2026', status: 'verified' },
    { id: 'd3', name: 'Vehicle Insurance', expiry: 'Dec 2025', status: 'verified' },
    { id: 'd4', name: 'NIN (National ID)', expiry: 'N/A',      status: 'verified' },
  ],
};
export const DRIVER_EARNINGS = {
  today: 18400, thisWeek: 86400, lastWeek: 71200, todayTrips: 12,
  weeklyChart: [
    { day: 'Mon', amount: 9200  }, { day: 'Tue', amount: 14500 },
    { day: 'Wed', amount: 11000 }, { day: 'Thu', amount: 19800 },
    { day: 'Fri', amount: 22400 }, { day: 'Sat', amount: 17100 },
    { day: 'Sun', amount: 18400 },
  ],
};