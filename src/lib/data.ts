export type Dish = {
  name: string;
  subtitle: string;
  description: string;
  webpSequenceUrl: string;
  frameCount: number;
};

export const restaurantData = {
  name: 'SHAKES-PIER',
  tagline: 'Stimulates the taste nerves',
  theme: {
    default: 'dark',
    accentColor: '#D4AF37',
  },
  signatureDishes: [
    {
      name: 'SIGNATURE BUBBLE TEA',
      subtitle: 'ORIGINAL TAIWANESE FLAVOR',
      description: 'A creamy fusion of high-grade black tea, fresh milk, and our signature fluffy boba pearls, simmered to perfection in dark brown sugar.',
      webpSequenceUrl: 'https://ephfwuuqtuhlxqegyilo.supabase.co/storage/v1/object/public/shakes%20pier/webp/frame_000_delay-0.04s.webp',
      frameCount: 240,
    },
    {
      name: 'MATCHA LATTE',
      subtitle: 'CEREMONIAL GRADE',
      description: 'Experience the serene, earthy notes of premium Uji matcha, whisked into a velvety-smooth latte. A modern classic with a rich history.',
      webpSequenceUrl: 'https://ephfwuuqtuhlxqegyilo.supabase.co/storage/v1/object/public/shakes%20pier/matcha/frame_000_delay-0.04s.webp',
      frameCount: 120,
    },
    {
      name: 'TARO SWIRL',
      subtitle: 'A VIBRANT INDULGENCE',
      description: 'A visually stunning and delicious blend of natural taro and creamy milk, creating a sweet, nutty flavor profile with a beautiful lavender hue.',
      webpSequenceUrl: 'https://ephfwuuqtuhlxqegyilo.supabase.co/storage/v1/object/public/shakes%20pier/taro/frame_000_delay-0.04s.webp',
      frameCount: 120,
    },
  ] as Dish[],
  experience: {
    title: 'The Experience',
    headline: 'Where Culinary Art Meets Timeless Elegance',
    description: 'At SHAKES-PIER, we believe that dining is not just about food, but about creating lasting memories. Our philosophy is rooted in the fusion of traditional techniques with avant-garde creativity. The ambiance, designed to be both intimate and breathtaking, provides the perfect stage for a culinary journey that engages all your senses. Every detail, from the lighting to the service, is orchestrated to stimulate the taste nerves and stir the soul.',
  },
  menu: {
    title: 'Menu Highlights',
    headline: 'A Symphony of Flavors',
    items: [
      {
        name: 'Wagyu Dumplings',
        description: 'Pan-seared dumplings filled with A5 Wagyu, ginger, and scallions.',
        image: 'menu-item-1',
      },
      {
        name: 'Lobster Bisque',
        description: 'A rich and creamy bisque with chunks of fresh Maine lobster.',
        image: 'menu-item-2',
      },
      {
        name: 'Truffle Risotto',
        description: 'Arborio rice slow-cooked with black truffle and parmesan.',
        image: 'menu-item-3',
      },
      {
        name: 'Fried Chicken',
        description: 'Crispy fried chicken with a secret blend of spices.',
        image: 'menu-item-4',
      },
    ],
  },
  chef: {
    name: 'Julian Verse',
    title: 'Executive Chef',
    image: 'chef-portrait',
    quote: '"Every ingredient has a story. My job is to listen to it and tell it on the plate."',
    bio: 'With over two decades of experience in Michelin-starred kitchens across the globe, Chef Julian Verse brings a passion for purity and innovation to SHAKES-PIER. His culinary style is a testament to his belief in letting the finest ingredients shine, transforming them into works of art that are both familiar and surprising.',
  },
  reviews: {
    title: 'Acclaim & Recognition',
    items: [
      {
        source: 'Michelin Guide',
        logo: 'michelin-logo',
        comment: '"An extraordinary culinary destination."',
      },
      {
        source: 'Food & Wine',
        logo: 'food-wine-logo',
        comment: '"A flawless symphony of flavor and artistry."',
      },
      {
        source: 'The Gastronome',
        logo: 'gastronome-logo',
        comment: '"The most exciting menu in the city."',
      },
    ],
  },
  location: {
    address: '123 Bard Avenue, Stratford-upon-Avon, CV37 6AU',
    hours: {
      weekday: 'Mon - Fri: 6pm - 11pm',
      weekend: 'Sat - Sun: 5pm - 12am',
    },
  },
  navLinks: [
    { name: 'The Experience', href: '#experience' },
    { name: 'Menu', href: '#menu' },
    { name: 'Chef', href: '#chef' },
    { name: 'Press', href: '#reviews' },
    { name: 'Location', href: '#location' },
    { name: 'Reservations', href: '#reservations' },
  ],
};
