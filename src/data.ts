/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category, TariffPlan, Store, Product } from "./types";

export const INITIAL_STORES: Store[] = [
  {
    id: "dam-furniture",
    name: "DAM Furniture",
    logo: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=200&h=200",
    banner: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200&h=400",
    description: "Premium toifadagi zamonaviy turar joy va ofis mebellari. Biz har bir xonadon uchun individual dizayn asosida mebellar tayyorlaymiz.",
    phone: "+998 90 123 45 67",
    telegram: "https://t.me/dam_furniture",
    instagram: "https://instagram.com/dam_furniture",
    website: "https://damfurniture.uz",
    address: "Toshkent sh., Chilonzor tumani, Lutfiy ko‘chasi, 42-uy",
    workHours: "09:00 - 20:00 (Har kuni)",
    tariff: TariffPlan.Biznes,
    subscribers: 1420,
    views: 18900,
    featured: true
  },
  {
    id: "texno-smart",
    name: "Texno-Smart",
    logo: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=200&h=200",
    banner: "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?auto=format&fit=crop&q=80&w=1200&h=400",
    description: "Sifatli va kafolatlangan maishiy texnika va aksessuarlar. Eng so‘nggi smartfonlar, noutbuklar va gadjetlar hamyonbop narxlarda.",
    phone: "+998 93 500 11 22",
    telegram: "https://t.me/texno_smart",
    instagram: "https://instagram.com/texno_smart",
    website: "https://texnosmart.uz",
    address: "Toshkent sh., Yunusobod tumani, Amir Temur ko‘chasi, Malika savdo markazi",
    workHours: "10:00 - 19:00 (Seshanba - Yakshanba)",
    tariff: TariffPlan.Premium,
    subscribers: 890,
    views: 12450,
    featured: true
  },
  {
    id: "eco-decor",
    name: "ECO Decor & Flowers",
    logo: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=200&h=200",
    banner: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200&h=400",
    description: "Uyingiz va ofisingiz uchun estetik o‘simliklar va interyer buyumlari. Tabiiylik va shinamlik uyg‘unligi.",
    phone: "+998 94 999 88 77",
    telegram: "https://t.me/eco_decor",
    instagram: "https://instagram.com/eco_decor",
    website: "",
    address: "Toshkent sh., Yakkasaroy tumani, Shota Rustaveli ko‘chasi, 15-uy",
    workHours: "08:00 - 22:00 (Har kuni)",
    tariff: TariffPlan.Bepul,
    subscribers: 235,
    views: 3100
  },
  {
    id: "comfort-poyabzal",
    name: "Comfort Poyabzal",
    logo: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=200&h=200",
    banner: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200&h=400",
    description: "Haqiqiy charmdan tayyorlangan milliy va xorijiy poyabzallar. Oyoqlaringiz uchun 100% qulaylik va mustahkamlik.",
    phone: "+998 97 765 43 21",
    telegram: "https://t.me/comfort_shoes",
    instagram: "https://instagram.com/comfort_shoes",
    website: "https://comfortshoes.uz",
    address: "Samarqand sh., Mirzo Ulug‘bek ko‘chasi, 72-uy",
    workHours: "09:00 - 19:00 (Har kuni)",
    tariff: TariffPlan.Premium,
    subscribers: 512,
    views: 7800
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "DF-1001",
    storeId: "dam-furniture",
    name: "Moderna Divan & Kreslo To‘plami",
    price: 18500000,
    currency: "so‘m",
    description: "Italiya dizayni asosida yaratilgan, yuqori sifatli mato va mustahkam oqsuyak yog‘ochidan ishlangan hashamatli yashash xonasi mebel jamlanmasi. 3 kishilik divan va 2 dona qulay kreslolarni o‘z ichiga oladi.",
    category: Category.Mebel,
    code: "DF-1001",
    status: "Sotuvda",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800&h=600",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    views: 3450,
    likes: 312
  },
  {
    id: "DF-1002",
    storeId: "dam-furniture",
    name: "Oshxona Mebeli 'Mening Oshxonam'",
    price: 24000000,
    currency: "so‘m",
    description: "MDF va Akril qoplamali, jozibali ko'rinishga ega ultra-zamonaviy oshxona mebel to‘plami. Yumshoq yopiluvchi Blum mexanizmlari bilan jihozlangan. O'rnatish bepul.",
    category: Category.OshxonaMebellari,
    code: "DF-1002",
    status: "Sotuvda",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800&h=600",
    views: 2900,
    likes: 198
  },
  {
    id: "TS-5001",
    storeId: "texno-smart",
    name: "SMART Pro Noutbuk i7 13-Avlod",
    price: 13200000,
    currency: "so‘m",
    description: "O‘ta tezkor dizaynerlik va dasturlash noutbuki. 16GB RAM, 1TB SSD, 15.6 dyuymli IPS sensorli ekran va o‘ta yupqa alyuminiy korpus.",
    category: Category.Elektronika,
    code: "TS-5001",
    status: "Sotuvda",
    image: "https://images.unsplash.com/photo-1496181130204-7552aa1554da?auto=format&fit=crop&q=80&w=800&h=600",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    views: 4120,
    likes: 420
  },
  {
    id: "TS-5002",
    storeId: "texno-smart",
    name: "Premium Muzlatgich CoolFrost No-Frost",
    price: 8900000,
    currency: "so‘m",
    description: "Hajmi 450 litr bo‘lgan, aqliy inverter kompressorga ega, elektr energiyasini tejovchi to‘liq No-Frost texnologiyali ultra-jim muzlatgich. 3 yil kafolat beriladi.",
    category: Category.MaishiyTexnika,
    code: "TS-5002",
    status: "Sotuvda",
    image: "https://images.unsplash.com/photo-1571175432247-fe0320b5de8a?auto=format&fit=crop&q=80&w=800&h=600",
    views: 1800,
    likes: 95
  },
  {
    id: "ED-3001",
    storeId: "eco-decor",
    name: "Bonsay Terarium Ekologik Kompakt",
    price: 450000,
    currency: "so‘m",
    description: "Kichik shisha idish ichidagi mo'jizaviy yashillik dunyosi. Maxsus parvarish talab qilmaydi, uyingiz yoki ofisingiz stoli uchun eng ajoyib sovg'a va dekor.",
    category: Category.GulVaSovgalar,
    code: "ED-3001",
    status: "Sotuvda",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=800&h=600",
    views: 940,
    likes: 84
  },
  {
    id: "ED-3002",
    storeId: "eco-decor",
    name: "Yorqin Devor Dekori 'Lofat Panel'",
    price: 320000,
    currency: "so‘m",
    description: "Tabiiy daraxt po'stloqlari va barqarorlashtirilgan moxdan tayyorlangan ekologik tozalikka ega hashamatli devoriy dekor paneli. Suv quymasa ham 5 yil davomida yashil bo'lib turadi.",
    category: Category.InteryerVaDekor,
    code: "ED-3002",
    status: "Sotuvda",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800&h=600",
    views: 1100,
    likes: 120
  },
  {
    id: "CP-4001",
    storeId: "comfort-poyabzal",
    name: "Biznes Toifali Oxford Poyabzali",
    price: 850000,
    currency: "so‘m",
    description: "100% tabiiy italyan charmidan tayyorlangan, klassik bog'ichli erkaklar poyabzali. Yumshoq ortopedik stelkaga ega bo'lib, kun davomida charchatmaydi.",
    category: Category.Poyabzal,
    code: "CP-4001",
    status: "Sotuvda",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&q=80&w=800&h=600",
    views: 1250,
    likes: 154
  },
  {
    id: "CP-4002",
    storeId: "comfort-poyabzal",
    name: "Krasovka 'Urban Fly'",
    price: 640000,
    currency: "so‘m",
    description: "Yengil, nafas oluvchi maxsus to'qimali qoplama bilan yaratilgan shahar yoshlari uchun krasovka. Tagligi ultra-elastik ko'pikli va har qanday sirpanishdan himoyalangan.",
    category: Category.SportAnjomlari,
    code: "CP-4002",
    status: "Tugagan",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800&h=600",
    views: 1980,
    likes: 211
  }
];

export const CATEGORY_ICONS: Record<Category, string> = {
  [Category.Mebel]: "Sofa",
  [Category.OshxonaMebellari]: "ChefHat",
  [Category.MaishiyTexnika]: "Refrigerator",
  [Category.Elektronika]: "Laptop",
  [Category.QurilishMateriallari]: "Hammer",
  [Category.InteryerVaDekor]: "Paintbrush",
  [Category.KiyimKechak]: "Shirt",
  [Category.Poyabzal]: "Footprints",
  [Category.Aksessuarlar]: "Watch",
  [Category.AvtoQismlar]: "Wrench",
  [Category.BolalarMahsulotlari]: "Baby",
  [Category.SportAnjomlari]: "Trophy",
  [Category.OfisJihozlari]: "Briefcase",
  [Category.Kitoblar]: "BookOpen",
  [Category.GulVaSovgalar]: "Gift",
  [Category.Xizmatlar]: "Scissors",
  [Category.Boshqa]: "Layers"
};
