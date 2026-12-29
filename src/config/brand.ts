export interface OpeningHour {
  day: string;
  dayIndex: number; // 0 = Sun, 1 = Mon, ... 6 = Sat
  hoursLabel: string;
  openMin: number; // minutes from midnight IST
  closeMin: number;
}

export const BRAND = {
  name: 'Desi Tadka',
  hindiName: 'देसी तड़का',
  parentBranding: 'Unit of Bhagwati Sweets & Confectionery',
  tagline: "Taste That's Worth Sharing ...",
  cuisineLine: 'North Indian • Tandoor • Biryani • Indo-Chinese',
  priceRange: '₹200–₹400 per person',
  addressShort: 'IT Chowk, Rajkumarganj, Darbhanga',
  addressFull: 'IT Chowk, near Rajkumarganj, Rajkumarganj, Kathalbari, Darbhanga, Bihar 846004, India',
  plusCode: '5V4X+8H Darbhanga, Bihar',
  coordinates: {
    lat: 26.1558123,
    lng: 85.8988793,
  },
  phoneDisplay: '081023 53163',
  phoneRaw: '+918102353163',
  whatsappNumber: '918102353163',
  googleMapsUrl:
    'https://www.google.com/maps/place/Desi+Tadka/@26.1556756,85.8988199,17z/data=!4m16!1m9!3m8!1s0x39edb9640a9b67d1:0x73beb7eccd4c7e7d!2sDesi+Tadka!8m2!3d26.1558123!4d85.8988793!9m1!1b1!16s%2Fg%2F11hzpkr7lj!3m5!1s0x39edb9640a9b67d1:0x73beb7eccd4c7e7d!8m2!3d26.1558123!4d85.8988793!16s%2Fg%2F11hzpkr7lj?entry=ttu',
  rating: {
    overall: 4.0,
    totalReviews: 1528,
    breakdown: [
      { stars: 5, count: 721, pct: 47.2 },
      { stars: 4, count: 442, pct: 28.9 },
      { stars: 3, count: 191, pct: 12.5 },
      { stars: 2, count: 53, pct: 3.5 },
      { stars: 1, count: 121, pct: 7.9 },
    ],
  },
  deliveryPartners: [
    {
      name: 'Zomato',
      fee: '₹40–₹60 fee',
      eta: '30–40 min',
      color: '#E23744',
      url: 'https://www.zomato.com/darbhanga/restaurants?q=Desi+Tadka',
    },
    {
      name: 'Swiggy',
      fee: 'Up to ₹10 fee',
      eta: '35–50 min',
      color: '#FC8019',
      url: 'https://www.swiggy.com/search?query=Desi+Tadka+Darbhanga',
    },
  ],
  hours: [
    { day: 'Monday', dayIndex: 1, hoursLabel: '10:30 AM – 10:30 PM', openMin: 630, closeMin: 1350 },
    { day: 'Tuesday', dayIndex: 2, hoursLabel: '10:30 AM – 10:30 PM', openMin: 630, closeMin: 1350 },
    { day: 'Wednesday', dayIndex: 3, hoursLabel: '10:30 AM – 10:30 PM', openMin: 630, closeMin: 1350 },
    { day: 'Thursday', dayIndex: 4, hoursLabel: '10:30 AM – 10:30 PM', openMin: 630, closeMin: 1350 },
    { day: 'Friday', dayIndex: 5, hoursLabel: '10:30 AM – 10:30 PM', openMin: 630, closeMin: 1350 },
    { day: 'Saturday', dayIndex: 6, hoursLabel: '10:30 AM – 10:00 PM', openMin: 630, closeMin: 1320 },
    { day: 'Sunday', dayIndex: 0, hoursLabel: '10:30 AM – 10:30 PM', openMin: 630, closeMin: 1350 },
  ] as OpeningHour[],
  amenities: [
    { title: 'Air-Conditioned Dining', detail: 'Cool, cozy comfort for lunch & dinner' },
    { title: 'Wooden Lattice Booths', detail: 'Semi-private couple & family-friendly partitions' },
    { title: 'Wheelchair Accessible', detail: 'Accessible seating area & restroom available' },
    { title: 'Free Parking', detail: 'Free lot on-site (can get snug at peak dinner rush)' },
  ],
  testimonials: [
    {
      name: 'Kumar Deepak Raj',
      rating: 5,
      source: 'Google Review',
      quote:
        'Desi Tadka, Darbhanga, is truly a paradise for food lovers! You often have to wait for a while to get a seat, which clearly shows how much people love the food here.',
      highlight: 'Fan Favorite',
    },
    {
      name: 'Tarique Anwar',
      rating: 5,
      source: 'Google Review',
      quote:
        'The best value for money experience. Food is top notch in terms of cooking and taste.',
      highlight: 'Value for Money',
    },
    {
      name: 'Verified Local Diner',
      rating: 5,
      source: 'Google Maps Highlight',
      quote:
        'Awesome food tasting… Chicken Biryani & mutton biryani so tasty, paired with crispy Chicken Lollipop in cozy private booths.',
      highlight: 'Biryani & Starters',
    },
  ],
  coupons: [
    {
      code: 'SAVE20',
      label: 'Weekend Special — 20% OFF',
      description: '20% off your verified item subtotal on direct orders.',
      type: 'percent' as const,
      value: 20,
      maxDiscount: 9999,
    },
    {
      code: 'FIRST50',
      label: 'First Order — 50% OFF (up to ₹150)',
      description: '50% off item subtotal, capped at ₹150 for first-time direct orders.',
      type: 'percent' as const,
      value: 50,
      maxDiscount: 150,
    },
  ],
  deliveryFee: 40,
  freeDeliveryThreshold: 400,
  platformFee: 10,
} as const;

export function getLiveOpenStatus() {
  const now = new Date();
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const istDate = new Date(istString);
  const dayIndex = istDate.getDay();
  const currentMin = istDate.getHours() * 60 + istDate.getMinutes();
  const today = BRAND.hours.find((h) => h.dayIndex === dayIndex) || BRAND.hours[0];
  const isOpen = currentMin >= today.openMin && currentMin < today.closeMin;

  const formatMinutes = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
  };

  return {
    isOpen,
    today,
    dayIndex,
    label: isOpen ? 'Open Now' : 'Closed',
    detail: isOpen
      ? `Closes ${formatMinutes(today.closeMin)} IST`
      : currentMin < today.openMin
        ? `Opens today ${formatMinutes(today.openMin)}`
        : 'Opens tomorrow 10:30 AM',
  };
}
