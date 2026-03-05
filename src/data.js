const products = [
  // ===== APPLE =====
  {
    id: 1,
    name: "Apple iMac 27\" 5K Retina, 1TB SSD",
    price: 169999,
    originalPrice: 200000,
    discount: "15% OFF",
    rating: 4.5,
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Desktops/Images/273882_0_C3_VUDbCS.png?updatedAt=1763107086162?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/309731_0_yooz4b.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/305382_uvrdrb.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/301165_0_rmd0hf.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/303838_oqpio4.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Large%20Appliances/Refrigerator/Images/267758_0_kicih5.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/315386_0_hzcc0xjWJ.png?updatedAt=1766429318198?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Wireless%20Earbuds/Images/311869_o1hcu9.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/316165_0_MN9iQfotV.png?updatedAt=1763015547891?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/313263_0_sq0dtm.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Monitor/Images/318370_0_1xW2Kbg8t.png?updatedAt=1759327091775?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Tablets%20and%20iPads/Images/305985_0_PrlpyhdYd.png?updatedAt=1762776825006?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Headphones%20and%20Earphones/Images/319022_0_miv5zDLbY.png?updatedAt=1763650200629?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/315840_0_mo4jvd.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/307343_0_tvjpka.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/310669_0_oxegtq.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/316840_0__FXx2wOvA8.png?updatedAt=1763117712046?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/306604_0_bcvgzw.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Wireless%20Earbuds/Images/303676_j4jvng.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/315786_0_rkuggf.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Large%20Appliances/Refrigerator/Images/314449_0_wYiZpv3jz.png?updatedAt=1764077719451?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/304448_0_w6jksd.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/316299_0_udgulm.png?tr=w-400",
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
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Small%20Appliances/Vacuum%20Cleaners/Images/300085_0_bgWvKKMs6.png?updatedAt=1760543472791?tr=w-400",
    isBestseller: false,
    brand: "Dyson",
    category: "Appliances",
    description: "Laser dust detection. 240 AW suction. LCD screen. 60 min runtime."
  },
  {
    id: 24,
    name: "Dyson V15 Detect Absolute Vacuum",
    price: 62900,
    originalPrice: 72900,
    discount: "14% OFF",
    rating: 4.6,
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Small%20Appliances/Vacuum%20Cleaners/Images/300085_0_bgWvKKMs6.png?updatedAt=1760543472791?tr=w-400",
    isBestseller: false,
    brand: "Dyson",
    category: "Appliances",
    description: "Laser dust detection. 240 AW suction. LCD screen. 60 min runtime."
  },{
    id: 24,
    name: "Dyson V15 Detect Absolute Vacuum",
    price: 62900,
    originalPrice: 72900,
    discount: "14% OFF",
    rating: 4.6,
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Small%20Appliances/Vacuum%20Cleaners/Images/300085_0_bgWvKKMs6.png?updatedAt=1760543472791?tr=w-400",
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