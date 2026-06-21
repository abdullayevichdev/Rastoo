/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Category {
  Mebel = "Mebel",
  OshxonaMebellari = "Oshxona mebellari",
  MaishiyTexnika = "Maishiy texnika",
  Elektronika = "Elektronika",
  QurilishMateriallari = "Qurilish materiallari",
  InteryerVaDekor = "Interyer va dekor",
  KiyimKechak = "Kiyim-kechak",
  Poyabzal = "Poyabzal",
  Aksessuarlar = "Aksessuarlar",
  AvtoQismlar = "Avto ehtiyot qismlar",
  BolalarMahsulotlari = "Bolalar mahsulotlari",
  SportAnjomlari = "Sport anjomlari",
  OfisJihozlari = "Ofis jihozlari",
  Kitoblar = "Kitoblar",
  GulVaSovgalar = "Gul va sovg‘alar",
  Xizmatlar = "Xizmat ko‘rsatuvchi bizneslar",
  Boshqa = "Boshqa mahsulot va xizmatlar"
}

export enum TariffPlan {
  Bepul = "Bepul",
  Premium = "Premium",
  Biznes = "Biznes"
}

export interface Store {
  id: string; // e.g., "dam-furniture"
  name: string;
  logo: string;
  banner: string;
  description: string;
  phone: string;
  telegram: string;
  instagram: string;
  website: string;
  address: string;
  workHours: string;
  tariff: TariffPlan;
  subscribers: number;
  views: number;
  featured?: boolean;
}

export interface Product {
  id: string; // e.g. "DF-1001"
  storeId: string;
  name: string;
  price: number; // in UZS
  currency: string;
  description: string;
  category: Category;
  code: string;
  status: "Sotuvda" | "Tugagan";
  image: string;
  videoUrl?: string; // e.g., a YouTube url placeholder
  views: number;
  likes: number;
  isAd?: boolean;
}

export interface Message {
  id: string;
  sender: "buyer" | "store";
  receiverId: string; // storeId or buyerId
  text: string;
  timestamp: string;
  productId?: string;
}

export interface ChatSession {
  id: string; // e.g., "buyer-dam-furniture"
  storeId: string;
  lastMessage: string;
  unreadCount: number;
  messages: Message[];
}

export interface AdCampaign {
  id: string;
  title: string;
  imageUrl: string;
  link: string;
  clicks: number;
  status: "Active" | "Paused";
}
