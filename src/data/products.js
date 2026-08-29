const products = [
  // =========================
  // 🛒 GROCERIES
  // =========================

  {
    id: 1,
    title: "Ponni Boiled Rice",
    description: "Premium quality Ponni boiled rice suitable for everyday South Indian meals.",
    category: "Groceries",
    price: 68,
    originalPrice: 75,
    discount: 9,
    rating: 4.5,
    stock: 50,
    brand: "India Gate",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/rice/thumbnail.webp"
  },

  {
    id: 2,
    title: "Idli Rice",
    description: "Quality idli rice perfect for soft and fluffy idlis and dosas.",
    category: "Groceries",
    price: 58,
    originalPrice: 65,
    discount: 11,
    rating: 4.6,
    stock: 60,
    brand: "Tamil Fresh",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/rice/thumbnail.webp"
  },

  {
    id: 3,
    title: "Toor Dal",
    description: "Premium quality split pigeon peas for sambar and everyday cooking.",
    category: "Groceries",
    price: 165,
    originalPrice: 180,
    discount: 8,
    rating: 4.5,
    stock: 45,
    brand: "Aashirvaad",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp"
  },

  {
    id: 4,
    title: "Urad Dal",
    description: "High quality urad dal for idli, dosa and traditional South Indian dishes.",
    category: "Groceries",
    price: 145,
    originalPrice: 160,
    discount: 9,
    rating: 4.4,
    stock: 40,
    brand: "Tamil Fresh",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp"
  },

  {
    id: 5,
    title: "Moong Dal",
    description: "Clean and nutritious moong dal suitable for daily cooking.",
    category: "Groceries",
    price: 125,
    originalPrice: 140,
    discount: 11,
    rating: 4.5,
    stock: 50,
    brand: "India Fresh",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp"
  },

  {
    id: 6,
    title: "White Sugar",
    description: "Fine crystal sugar for tea, coffee, sweets and everyday cooking.",
    category: "Groceries",
    price: 52,
    originalPrice: 58,
    discount: 10,
    rating: 4.4,
    stock: 100,
    brand: "Madhur",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/sugar/thumbnail.webp"
  },

  {
    id: 7,
    title: "Groundnut Oil",
    description: "Premium filtered groundnut oil for authentic South Indian cooking.",
    category: "Groceries",
    price: 205,
    originalPrice: 225,
    discount: 9,
    rating: 4.6,
    stock: 35,
    brand: "Gold Winner",
    unit: "1 L",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp"
  },

  {
    id: 8,
    title: "Sunflower Oil",
    description: "Light and refined sunflower cooking oil.",
    category: "Groceries",
    price: 165,
    originalPrice: 180,
    discount: 8,
    rating: 4.4,
    stock: 40,
    brand: "Fortune",
    unit: "1 L",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp"
  },

  {
    id: 9,
    title: "Aashirvaad Atta",
    description: "Whole wheat flour suitable for soft chapatis and rotis.",
    category: "Groceries",
    price: 115,
    originalPrice: 130,
    discount: 12,
    rating: 4.7,
    stock: 45,
    brand: "Aashirvaad",
    unit: "2 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/whole-wheat/thumbnail.webp"
  },

  {
    id: 10,
    title: "Fresh Milk",
    description: "Fresh toned milk for tea, coffee, breakfast and daily use.",
    category: "Groceries",
    price: 48,
    originalPrice: 52,
    discount: 8,
    rating: 4.6,
    stock: 80,
    brand: "Aavin",
    unit: "1 L",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/milk/thumbnail.webp"
  },

  // =========================
  // 🍎 FRUITS & VEGETABLES
  // =========================

  {
    id: 11,
    title: "Fresh Tomato",
    description: "Fresh red tomatoes suitable for cooking and salads.",
    category: "Groceries",
    price: 45,
    originalPrice: 55,
    discount: 18,
    rating: 4.3,
    stock: 100,
    brand: "Fresh Farm",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/vegetables/tomato/thumbnail.webp"
  },

  {
    id: 12,
    title: "Fresh Potato",
    description: "Fresh quality potatoes for everyday cooking.",
    category: "Groceries",
    price: 40,
    originalPrice: 48,
    discount: 17,
    rating: 4.4,
    stock: 100,
    brand: "Fresh Farm",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/vegetables/potato/thumbnail.webp"
  },

  {
    id: 13,
    title: "Fresh Onion",
    description: "Fresh onions suitable for South Indian cooking.",
    category: "Groceries",
    price: 42,
    originalPrice: 50,
    discount: 16,
    rating: 4.4,
    stock: 100,
    brand: "Fresh Farm",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/vegetables/onion/thumbnail.webp"
  },

  {
    id: 14,
    title: "Robusta Banana",
    description: "Fresh naturally ripened bananas.",
    category: "Groceries",
    price: 55,
    originalPrice: 65,
    discount: 15,
    rating: 4.5,
    stock: 80,
    brand: "Fresh Farm",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/banana/thumbnail.webp"
  },

  {
    id: 15,
    title: "Fresh Apple",
    description: "Crisp and juicy apples suitable for healthy snacking.",
    category: "Groceries",
    price: 180,
    originalPrice: 210,
    discount: 14,
    rating: 4.6,
    stock: 60,
    brand: "Fresh Farm",
    unit: "1 kg",
    location: "Tamil Nadu",
    thumbnail: "https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp"
  },

  // =========================
  // 💻 ELECTRONICS
  // =========================

  {
    id: 16,
    title: "Wireless Bluetooth Earbuds",
    description: "Compact wireless earbuds with charging case and clear audio.",
    category: "Electronics",
    price: 899,
    originalPrice: 1299,
    discount: 31,
    rating: 4.3,
    stock: 30,
    brand: "boAt",
    unit: "1 pair",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mobile-accessories/airpods/thumbnail.webp"
  },

  {
    id: 17,
    title: "Wireless Keyboard",
    description: "Slim wireless keyboard suitable for laptops and desktops.",
    category: "Electronics",
    price: 749,
    originalPrice: 999,
    discount: 25,
    rating: 4.4,
    stock: 25,
    brand: "Logitech",
    unit: "1 unit",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro/thumbnail.webp"
  },

  {
    id: 18,
    title: "Wireless Mouse",
    description: "Ergonomic wireless mouse for office and everyday computing.",
    category: "Electronics",
    price: 499,
    originalPrice: 699,
    discount: 29,
    rating: 4.5,
    stock: 40,
    brand: "Logitech",
    unit: "1 unit",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/laptops/hp-omen-16-inch/thumbnail.webp"
  },

  {
    id: 19,
    title: "USB-C Fast Charger",
    description: "Fast charging USB-C adapter suitable for compatible smartphones.",
    category: "Electronics",
    price: 699,
    originalPrice: 999,
    discount: 30,
    rating: 4.4,
    stock: 35,
    brand: "boAt",
    unit: "1 unit",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mobile-accessories/usb-cable/thumbnail.webp"
  },

  {
    id: 20,
    title: "Power Bank 10000mAh",
    description: "Portable power bank with high-capacity battery.",
    category: "Electronics",
    price: 999,
    originalPrice: 1499,
    discount: 33,
    rating: 4.5,
    stock: 30,
    brand: "Ambrane",
    unit: "1 unit",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mobile-accessories/power-bank/thumbnail.webp"
  },

  // =========================
  // 👕 FASHION
  // =========================

  {
    id: 21,
    title: "Men's Cotton T-Shirt",
    description: "Comfortable cotton casual T-shirt suitable for everyday wear.",
    category: "Fashion",
    price: 499,
    originalPrice: 799,
    discount: 38,
    rating: 4.4,
    stock: 50,
    brand: "Roadster",
    unit: "1 piece",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mens-shirts/blue-shirt/thumbnail.webp"
  },

  {
    id: 22,
    title: "Men's Casual Shirt",
    description: "Comfortable casual shirt suitable for college and everyday use.",
    category: "Fashion",
    price: 799,
    originalPrice: 1199,
    discount: 33,
    rating: 4.5,
    stock: 35,
    brand: "Allen Solly",
    unit: "1 piece",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mens-shirts/blue-shirt/thumbnail.webp"
  },

  {
    id: 23,
    title: "Women's Cotton Kurti",
    description: "Comfortable cotton kurti with a stylish everyday design.",
    category: "Fashion",
    price: 699,
    originalPrice: 999,
    discount: 30,
    rating: 4.6,
    stock: 40,
    brand: "Libas",
    unit: "1 piece",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/womens-dresses/black-sun-comes-up-shorts/thumbnail.webp"
  },

  {
    id: 24,
    title: "Women's Casual Dress",
    description: "Stylish casual dress suitable for everyday outings.",
    category: "Fashion",
    price: 899,
    originalPrice: 1399,
    discount: 36,
    rating: 4.5,
    stock: 30,
    brand: "Only",
    unit: "1 piece",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/womens-dresses/black-sun-comes-up-shorts/thumbnail.webp"
  },

  {
    id: 25,
    title: "Classic Denim Jeans",
    description: "Comfortable denim jeans with a modern casual fit.",
    category: "Fashion",
    price: 999,
    originalPrice: 1599,
    discount: 38,
    rating: 4.5,
    stock: 35,
    brand: "Levis",
    unit: "1 piece",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mens-shirts/blue-shirt/thumbnail.webp"
  },

  // =========================
  // 💄 BEAUTY
  // =========================

  {
    id: 26,
    title: "Face Wash",
    description: "Gentle face wash suitable for everyday skincare.",
    category: "Beauty",
    price: 199,
    originalPrice: 249,
    discount: 20,
    rating: 4.5,
    stock: 60,
    brand: "Himalaya",
    unit: "100 ml",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/skin-care/face-wash/thumbnail.webp"
  },

  {
    id: 27,
    title: "Moisturizing Cream",
    description: "Lightweight moisturizing cream for everyday skin hydration.",
    category: "Beauty",
    price: 249,
    originalPrice: 325,
    discount: 23,
    rating: 4.4,
    stock: 50,
    brand: "Nivea",
    unit: "100 ml",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/skin-care/face-wash/thumbnail.webp"
  },

  {
    id: 28,
    title: "Shampoo",
    description: "Daily care shampoo suitable for regular hair washing.",
    category: "Beauty",
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.5,
    stock: 45,
    brand: "Dove",
    unit: "650 ml",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/skin-care/face-wash/thumbnail.webp"
  },

  {
    id: 29,
    title: "Sunscreen SPF 50",
    description: "Lightweight sunscreen for everyday outdoor protection.",
    category: "Beauty",
    price: 449,
    originalPrice: 599,
    discount: 25,
    rating: 4.6,
    stock: 40,
    brand: "Minimalist",
    unit: "50 g",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/skin-care/face-wash/thumbnail.webp"
  },

  {
    id: 30,
    title: "Lip Balm",
    description: "Moisturizing lip balm for daily lip care.",
    category: "Beauty",
    price: 149,
    originalPrice: 199,
    discount: 25,
    rating: 4.4,
    stock: 70,
    brand: "Nivea",
    unit: "4.8 g",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/skin-care/face-wash/thumbnail.webp"
  },

  // =========================
  // 🏠 HOME
  // =========================

  {
    id: 31,
    title: "Non-Stick Frying Pan",
    description: "Durable non-stick frying pan suitable for everyday cooking.",
    category: "Home",
    price: 699,
    originalPrice: 999,
    discount: 30,
    rating: 4.5,
    stock: 30,
    brand: "Prestige",
    unit: "1 piece",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-whisk/thumbnail.webp"
  },

  {
    id: 32,
    title: "Stainless Steel Water Bottle",
    description: "Reusable stainless steel water bottle for home, college and office.",
    category: "Home",
    price: 399,
    originalPrice: 599,
    discount: 33,
    rating: 4.6,
    stock: 50,
    brand: "Milton",
    unit: "1 L",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/kitchen-accessories/box-18/thumbnail.webp"
  },

  {
    id: 33,
    title: "Kitchen Storage Containers",
    description: "Set of airtight containers for organized kitchen storage.",
    category: "Home",
    price: 499,
    originalPrice: 699,
    discount: 29,
    rating: 4.5,
    stock: 35,
    brand: "Cello",
    unit: "Set of 5",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/kitchen-accessories/box-18/thumbnail.webp"
  },

  {
    id: 34,
    title: "LED Table Lamp",
    description: "Compact LED table lamp suitable for study and work desks.",
    category: "Home",
    price: 599,
    originalPrice: 899,
    discount: 33,
    rating: 4.4,
    stock: 30,
    brand: "Wipro",
    unit: "1 unit",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/lighting/ceiling-light/thumbnail.webp"
  },

  {
    id: 35,
    title: "Cotton Bedsheet",
    description: "Soft cotton bedsheet with a modern printed design.",
    category: "Home",
    price: 799,
    originalPrice: 1199,
    discount: 33,
    rating: 4.6,
    stock: 25,
    brand: "Bombay Dyeing",
    unit: "Double bed",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/home-decoration/bedside-table/thumbnail.webp"
  },

  // =========================
  // ⌚ ACCESSORIES
  // =========================

  {
    id: 36,
    title: "Analog Wrist Watch",
    description: "Classic analog wrist watch suitable for everyday wear.",
    category: "Accessories",
    price: 999,
    originalPrice: 1499,
    discount: 33,
    rating: 4.4,
    stock: 25,
    brand: "Fastrack",
    unit: "1 watch",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date/thumbnail.webp"
  },

  {
    id: 37,
    title: "Leather Wallet",
    description: "Compact wallet with multiple card and cash compartments.",
    category: "Accessories",
    price: 399,
    originalPrice: 699,
    discount: 43,
    rating: 4.5,
    stock: 40,
    brand: "WildHorn",
    unit: "1 wallet",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mens-shirts/blue-shirt/thumbnail.webp"
  },

  {
    id: 38,
    title: "Sunglasses",
    description: "Stylish sunglasses suitable for everyday outdoor use.",
    category: "Accessories",
    price: 499,
    originalPrice: 799,
    discount: 38,
    rating: 4.4,
    stock: 35,
    brand: "Fastrack",
    unit: "1 pair",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/thumbnail.webp"
  },

  {
    id: 39,
    title: "Casual Backpack",
    description: "Spacious backpack suitable for college, office and travel.",
    category: "Accessories",
    price: 899,
    originalPrice: 1299,
    discount: 31,
    rating: 4.6,
    stock: 30,
    brand: "American Tourister",
    unit: "1 bag",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mens-shirts/blue-shirt/thumbnail.webp"
  },

  {
    id: 40,
    title: "Bluetooth Smart Watch",
    description: "Smart watch with fitness tracking and Bluetooth connectivity.",
    category: "Accessories",
    price: 1499,
    originalPrice: 2499,
    discount: 40,
    rating: 4.3,
    stock: 25,
    brand: "boAt",
    unit: "1 watch",
    location: "India",
    thumbnail: "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date/thumbnail.webp"
  }
];

export default products;