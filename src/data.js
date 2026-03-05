const products = [
  // ===== APPLE =====
  {
    id: 1,
    name: "Apple iMac 27\" 5K Retina, 1TB SSD",
    price: 169999,
    originalPrice: 200000,
    discount: "15% OFF",
    rating: 4.5,
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/imac-24-blue-selection-702702_AV1?wid=452&hei=420",
    isBestseller: true,
    brand: "Apple",
    category: "Desktops",
    description: "Stunningly immersive 27-inch 5K Retina display with 1TB SSD storage."
  },
  {
    id: 2,
    name: "Apple iPhone 16 Pro Max 256GB",
    price: 144900,
    originalPrice: 164900,
    discount: "12% OFF",
    rating: 4.8,
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-16-pro-finish-select-202409-6-3inch-deserttitanium?wid=400&hei=400",
    isBestseller: true,
    brand: "Apple",
    category: "Phones",
    description: "Titanium design. A18 Pro chip. 48MP camera system."
  },
  {
    id: 3,
    name: "Apple MacBook Air M3 13\" 256GB",
    price: 114900,
    originalPrice: 129900,
    discount: "12% OFF",
    rating: 4.7,
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mba13-midnight-select-202402?wid=452&hei=420",
    isBestseller: true,
    brand: "Apple",
    category: "Laptops",
    description: "Supercharged by M3 chip. Up to 18 hours battery."
  },
  {
    id: 4,
    name: "Apple AirPods Pro 2nd Gen USB-C",
    price: 24900,
    originalPrice: 26900,
    discount: "7% OFF",
    rating: 4.6,
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MQD83?wid=400&hei=400",
    isBestseller: false,
    brand: "Apple",
    category: "Audio",
    description: "Active Noise Cancellation. Adaptive Audio. Personalized Spatial Audio."
  },

  // ===== SAMSUNG =====
  {
    id: 5,
    name: "Samsung Galaxy S24 Ultra 256GB",
    price: 129999,
    originalPrice: 149999,
    discount: "13% OFF",
    rating: 4.7,
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-ultra-s928-sm-s928bztdins-thumb-539295453?$172_172_PNG$",
    isBestseller: true,
    brand: "Samsung",
    category: "Phones",
    description: "Galaxy AI. Titanium frame. 200MP camera. S Pen built-in."
  },
  {
    id: 6,
    name: "Samsung 633L Side-by-Side Refrigerator",
    price: 97000,
    originalPrice: 156000,
    discount: "38% OFF",
    rating: 4.4,
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/rs78cg8543s9hl/gallery/in-side-by-side-rs78cg8543s9hl-thumb-538893029?$172_172_PNG$",
    isBestseller: false,
    brand: "Samsung",
    category: "Appliances",
    description: "SpaceMax™ Technology with All-Around Cooling & Digital Inverter."
  },
  {
    id: 7,
    name: "Samsung 65\" Crystal 4K UHD Smart TV",
    price: 62990,
    originalPrice: 94900,
    discount: "34% OFF",
    rating: 4.3,
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/ua65cu7700klxl/gallery/in-crystal-uhd-cu7700-ua65cu7700klxl-thumb-537844857?$172_172_PNG$",
    isBestseller: false,
    brand: "Samsung",
    category: "TVs",
    description: "Crystal Processor 4K with Smart Hub and Gaming Hub."
  },
  {
    id: 8,
    name: "Samsung Galaxy Buds3 Pro",
    price: 17999,
    originalPrice: 22999,
    discount: "22% OFF",
    rating: 4.5,
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/2407/gallery/in-galaxy-buds3-pro-sm-r630nzaainu-thumb-539741735?$172_172_PNG$",
    isBestseller: false,
    brand: "Samsung",
    category: "Audio",
    description: "Intelligent ANC. 2-way speakers. Ultra Hi-Fi 24bit Audio."
  },

  // ===== ASUS =====
  {
    id: 9,
    name: "ASUS ROG Strix G16 Gaming Laptop",
    price: 134999,
    originalPrice: 174999,
    discount: "23% OFF",
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/71b3oj20YPL._SX679_.jpg",
    isBestseller: true,
    brand: "Asus",
    category: "Gaming",
    description: "Intel i9-14900HX, RTX 4070. 16\" QHD 240Hz Display."
  },
  {
    id: 10,
    name: "ASUS Zenbook 14 OLED, 32GB, 1TB",
    price: 114999,
    originalPrice: 158999,
    discount: "28% OFF",
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/71Hgsk1rMKL._SX679_.jpg",
    isBestseller: true,
    brand: "Asus",
    category: "Laptops",
    description: "14\" 2.8K OLED touchscreen. Intel Core Ultra 9. Ultralight at 1.2kg."
  },
  {
    id: 11,
    name: "ASUS ROG Swift PG32UCDM 32\" Monitor",
    price: 89999,
    originalPrice: 119999,
    discount: "25% OFF",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/71xFbWTER5L._SX679_.jpg",
    isBestseller: false,
    brand: "Asus",
    category: "Desktops",
    description: "32\" 4K QD-OLED, 240Hz, 0.03ms, HDMI 2.1 gaming monitor."
  },

  // ===== SONY =====
  {
    id: 12,
    name: "PlayStation 5 Slim 1TB Console",
    price: 49990,
    originalPrice: 54990,
    discount: "9% OFF",
    rating: 4.9,
    image: "https://m.media-amazon.com/images/I/51mTdnIjYpL._SX679_.jpg",
    isBestseller: true,
    brand: "Sony",
    category: "Gaming",
    description: "Next-gen gaming with DualSense controller and 4K gaming."
  },
  {
    id: 13,
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 26990,
    originalPrice: 34990,
    discount: "23% OFF",
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/51aXvjzcukL._SX679_.jpg",
    isBestseller: true,
    brand: "Sony",
    category: "Audio",
    description: "Industry-leading noise cancellation with Auto NC Optimizer."
  },
  {
    id: 14,
    name: "Sony Bravia 55\" 4K Ultra HD Smart TV",
    price: 74990,
    originalPrice: 99990,
    discount: "25% OFF",
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/71RB2GknGbL._SX679_.jpg",
    isBestseller: false,
    brand: "Sony",
    category: "TVs",
    description: "Cognitive Processor XR. Triluminos Pro. 120Hz Refresh Rate."
  },

  // ===== XIAOMI =====
  {
    id: 15,
    name: "Xiaomi 14 Ultra 512GB",
    price: 99999,
    originalPrice: 109999,
    discount: "9% OFF",
    rating: 4.4,
    image: "https://m.media-amazon.com/images/I/61poMObHBpL._SX679_.jpg",
    isBestseller: false,
    brand: "Xiaomi",
    category: "Phones",
    description: "Leica Summilux optics. Snapdragon 8 Gen 3. 5000mAh battery."
  },
  {
    id: 16,
    name: "Xiaomi 55\" A Pro QLED 4K Smart TV",
    price: 39999,
    originalPrice: 54999,
    discount: "27% OFF",
    rating: 4.3,
    image: "https://m.media-amazon.com/images/I/71kd9j8bm3L._SX679_.jpg",
    isBestseller: false,
    brand: "Xiaomi",
    category: "TVs",
    description: "QLED 4K with Dolby Vision, 30W speakers, Metal Bezel-less Design."
  },

  // ===== HP =====
  {
    id: 17,
    name: "HP Spectre x360 16\" 2-in-1 Laptop",
    price: 159999,
    originalPrice: 189999,
    discount: "16% OFF",
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/71nDRpj6VeL._SX679_.jpg",
    isBestseller: false,
    brand: "HP",
    category: "Laptops",
    description: "Intel Core Ultra 7. 16\" 3K+ OLED. 32GB RAM. 2TB SSD."
  },

  // ===== DELL =====
  {
    id: 18,
    name: "Dell XPS 15 OLED, i7, 16GB, 512GB",
    price: 139999,
    originalPrice: 169999,
    discount: "18% OFF",
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/71TGTavE7xL._SX679_.jpg",
    isBestseller: false,
    brand: "Dell",
    category: "Laptops",
    description: "15.6\" 3.5K OLED InfinityEdge. 13th Gen Intel Core i7."
  },

  // ===== BOSE =====
  {
    id: 19,
    name: "Bose QuietComfort Ultra Earbuds",
    price: 29900,
    originalPrice: 34900,
    discount: "14% OFF",
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/51ViV7DXrHL._SX679_.jpg",
    isBestseller: false,
    brand: "Bose",
    category: "Audio",
    description: "Immersive Audio. CustomTune sound. World-class noise cancellation."
  },

  // ===== LG =====
  {
    id: 20,
    name: "LG 65\" C3 4K OLED evo Smart TV",
    price: 149999,
    originalPrice: 214999,
    discount: "30% OFF",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/81IviJJqc+L._SX679_.jpg",
    isBestseller: true,
    brand: "LG",
    category: "TVs",
    description: "Self-lit OLED evo pixels. α9 Gen 6 AI Processor. 120Hz."
  },
  {
    id: 21,
    name: "LG 687L French Door Refrigerator",
    price: 119999,
    originalPrice: 164999,
    discount: "27% OFF",
    rating: 4.4,
    image: "https://m.media-amazon.com/images/I/61-C49MXVTL._SX679_.jpg",
    isBestseller: false,
    brand: "LG",
    category: "Appliances",
    description: "InstaView Door-in-Door™. Linear Cooling™. HygieneFRESH+™."
  },

  // ===== ONEPLUS =====
  {
    id: 22,
    name: "OnePlus 12 16GB RAM, 512GB",
    price: 64999,
    originalPrice: 74999,
    discount: "13% OFF",
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/61mmht4GXGL._SX679_.jpg",
    isBestseller: false,
    brand: "OnePlus",
    category: "Phones",
    description: "Snapdragon 8 Gen 3. 50MP Hasselblad cameras. 100W SUPERVOOC."
  },

  // ===== NINTENDO =====
  {
    id: 23,
    name: "Nintendo Switch OLED Model",
    price: 34999,
    originalPrice: 37999,
    discount: "8% OFF",
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/61fRqIbCLiL._SX679_.jpg",
    isBestseller: true,
    brand: "Nintendo",
    category: "Gaming",
    description: "7\" OLED screen. Wide adjustable stand. Enhanced audio."
  },

  // ===== DYSON =====
  {
    id: 24,
    name: "Dyson V15 Detect Absolute Vacuum",
    price: 62900,
    originalPrice: 72900,
    discount: "14% OFF",
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/61Wq2LBm5NL._SX679_.jpg",
    isBestseller: false,
    brand: "Dyson",
    category: "Appliances",
    description: "Laser dust detection. 240 AW suction. LCD screen. 60 min runtime."
  }
];

export const categories = [
  { name: "All", icon: "🏪", color: "#a78bfa" },
  { name: "Laptops", icon: "💻", color: "#60a5fa" },
  { name: "Phones", icon: "📱", color: "#34d399" },
  { name: "TVs", icon: "📺", color: "#f472b6" },
  { name: "Gaming", icon: "🎮", color: "#fb923c" },
  { name: "Audio", icon: "🎧", color: "#facc15" },
  { name: "Appliances", icon: "🏠", color: "#38bdf8" },
  { name: "Desktops", icon: "🖥️", color: "#c084fc" }
];

export const bannerSlides = [
  {
    title: "Tech That Inspires",
    subtitle: "Latest innovations from top brands at unbeatable prices",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    emoji: "🚀"
  },
  {
    title: "Mega Sale is Live!",
    subtitle: "Up to 38% OFF on premium electronics",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    emoji: "🔥"
  },
  {
    title: "Game Like a Pro",
    subtitle: "Next-gen consoles & gaming gear at the best prices",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    emoji: "🎮"
  }
];

export default products;