/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Store,
  Product,
  Category,
  TariffPlan
} from "../types";
import {
  LayoutDashboard,
  ShoppingBag,
  Plus,
  Edit2,
  Trash2,
  Settings,
  DollarSign,
  TrendingUp,
  MessageSquare,
  Sparkles,
  Search,
  Eye,
  Heart,
  Calendar,
  Layers,
  MapPin,
  Clock,
  Phone,
  Send,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Zap,
  Tag
} from "lucide-react";
import QRGenerator from "./QRGenerator";

interface StoreOwnerHubProps {
  stores: Store[];
  products: Product[];
  activeStoreId: string;
  onSelectStore: (id: string) => void;
  onUpdateStore: (store: Store) => void;
  onAddStore: (store: Store) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpgradeTariff: (storeId: string, plan: TariffPlan) => void;
  currentUserEmail: string;
}

export default function StoreOwnerHub({
  stores,
  products,
  activeStoreId,
  onSelectStore,
  onUpdateStore,
  onAddStore,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpgradeTariff,
  currentUserEmail
}: StoreOwnerHubProps) {
  const currentStore = stores.find((s) => s.id === activeStoreId) || stores[0];
  const [activeTab, setActiveTab] = useState<"stats" | "products" | "profile" | "tariff">("stats");

  // New product state form
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProdName, setNewProdName] = useState("");
  const [newProdPrice, setNewProdPrice] = useState(0);
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdCat, setNewProdCat] = useState<Category>(Category.Mebel);
  const [newProdImage, setNewProdImage] = useState("");
  const [newProdVideo, setNewProdVideo] = useState("");
  const [newProdCode, setNewProdCode] = useState("");
  const [newProdStatus, setNewProdStatus] = useState<"Sotuvda" | "Tugagan">("Sotuvda");

  // Create new store state form
  const [isCreatingStore, setIsCreatingStore] = useState(false);
  const [newStoreName, setNewStoreName] = useState("");
  const [newStoreDesc, setNewStoreDesc] = useState("");
  const [newStorePhone, setNewStorePhone] = useState("+998 9");
  const [newStoreAddress, setNewStoreAddress] = useState("");
  const [newStoreCategory, setNewStoreCategory] = useState<Category>(Category.Mebel);

  // Store profile editor fields
  const [editStoreName, setEditStoreName] = useState(currentStore.name);
  const [editStoreDesc, setEditStoreDesc] = useState(currentStore.description);
  const [editStorePhone, setEditStorePhone] = useState(currentStore.phone);
  const [editStoreTelegram, setEditStoreTelegram] = useState(currentStore.telegram);
  const [editStoreInstagram, setEditStoreInstagram] = useState(currentStore.instagram);
  const [editStoreWebsite, setEditStoreWebsite] = useState(currentStore.website);
  const [editStoreAddress, setEditStoreAddress] = useState(currentStore.address);
  const [editStoreWorkHours, setEditStoreWorkHours] = useState(currentStore.workHours);
  const [editStoreLogo, setEditStoreLogo] = useState(currentStore.logo);
  const [editStoreBanner, setEditStoreBanner] = useState(currentStore.banner);

  const activeStoreProducts = products.filter((p) => p.storeId === currentStore.id);

  // Stats
  const totalViews = activeStoreProducts.reduce((acc, p) => acc + p.views, 0) + currentStore.views;
  const totalLikes = activeStoreProducts.reduce((acc, p) => acc + p.likes, 0);
  const isPremiumOrBiz = currentStore.tariff === TariffPlan.Premium || currentStore.tariff === TariffPlan.Biznes;
  const isBiznes = currentStore.tariff === TariffPlan.Biznes;

  const handleCreateStoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStoreName.trim()) return;

    const newId = newStoreName.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    const generatedStore: Store = {
      id: newId,
      name: newStoreName,
      logo: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=200&h=200",
      banner: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200&h=400",
      description: newStoreDesc || "Yangi raqamli vitrina va do‘kon.",
      phone: newStorePhone,
      telegram: "https://t.me/" + newId,
      instagram: "https://instagram.com/" + newId,
      website: "",
      address: newStoreAddress || "Toshkent sh.",
      workHours: "09:00 - 18:00 (Dushanba - Shanba)",
      tariff: TariffPlan.Bepul,
      subscribers: 0,
      views: 10
    };

    onAddStore(generatedStore);
    onSelectStore(newId);
    setIsCreatingStore(false);
    setNewStoreName("");
    setNewStoreDesc("");
    setNewStoreAddress("");
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: Store = {
      ...currentStore,
      name: editStoreName,
      description: editStoreDesc,
      phone: editStorePhone,
      telegram: editStoreTelegram,
      instagram: editStoreInstagram,
      website: editStoreWebsite,
      address: editStoreAddress,
      workHours: editStoreWorkHours,
      logo: editStoreLogo,
      banner: editStoreBanner
    };
    onUpdateStore(updated);
    alert("Do‘kon profili muvaffaqiyatli saqlandi!");
  };

  const startAddProduct = () => {
    // Tariff Limits check
    if (currentStore.tariff === TariffPlan.Bepul && activeStoreProducts.length >= 10) {
      alert("Siz Bepul tarifdasiz! Bepul tarifda maksimal 10 ta mahsulot joylashtirish mumkin. Cheksiz mahsulotlar uchun Premium yoki Biznes tarifga o'ting.");
      setActiveTab("tariff");
      return;
    }

    setEditingProduct(null);
    setNewProdName("");
    setNewProdPrice(100000);
    setNewProdDesc("");
    setNewProdCat(Category.Mebel);
    setNewProdImage("https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800&h=600");
    setNewProdVideo("");
    setNewProdCode("CODE-" + Math.floor(Math.random() * 9000 + 1000));
    setNewProdStatus("Sotuvda");
    setIsAddingProduct(true);
  };

  const startEditProduct = (p: Product) => {
    setEditingProduct(p);
    setNewProdName(p.name);
    setNewProdPrice(p.price);
    setNewProdDesc(p.description);
    setNewProdCat(p.category);
    setNewProdImage(p.image);
    setNewProdVideo(p.videoUrl || "");
    setNewProdCode(p.code);
    setNewProdStatus(p.status);
    setIsAddingProduct(true);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    // Check Premium Tariff options (like video)
    if (newProdVideo && !isPremiumOrBiz) {
      alert("Harakat taqiqlandi: Mahsulotga video havola yuklash faqat Premium yoki Biznes tariflari egalari uchun mumkin.");
      return;
    }

    if (editingProduct) {
      const updated: Product = {
        ...editingProduct,
        name: newProdName,
        price: Number(newProdPrice),
        description: newProdDesc,
        category: newProdCat,
        image: newProdImage,
        videoUrl: newProdVideo || undefined,
        code: newProdCode,
        status: newProdStatus
      };
      onUpdateProduct(updated);
      alert("Mahsulot muvaffaqiyatli tahrirlandi!");
    } else {
      const generated: Product = {
        id: "P-" + Math.floor(Math.random() * 100000),
        storeId: currentStore.id,
        name: newProdName,
        price: Number(newProdPrice),
        currency: "so‘m",
        description: newProdDesc,
        category: newProdCat,
        code: newProdCode,
        status: newProdStatus,
        image: newProdImage,
        videoUrl: newProdVideo || undefined,
        views: 12,
        likes: 0
      };
      onAddProduct(generated);
      alert("Mahsulot muvaffaqiyatli qo‘shildi!");
    }
    setIsAddingProduct(false);
  };

  return (
    <div className="space-y-6">
      {/* Upper Brand panel & Store selector */}
      <div className="bg-white/60 p-6 rounded-3xl border border-white/50 backdrop-blur-xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={currentStore.logo}
              alt={currentStore.name}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-teal-500/20"
            />
            {isBiznes && (
              <span className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-white rounded-full p-1 shadow-md" title="Biznes statusi">
                <ShieldCheck className="w-4 h-4" />
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-slate-800">{currentStore.name}</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                currentStore.tariff === TariffPlan.Biznes
                  ? "bg-amber-100 text-amber-800 border border-amber-200"
                  : currentStore.tariff === TariffPlan.Premium
                  ? "bg-purple-100 text-purple-800 border border-purple-200"
                  : "bg-slate-100 text-slate-700 border border-slate-200"
              }`}>
                {currentStore.tariff} Tarif
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-sm line-clamp-1">{currentStore.description}</p>
            <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-500 inline-block font-mono mt-1">
              rastoo.uz/store/{currentStore.id}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex flex-col">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Do‘konni o'zgartirish</label>
            <select
              value={currentStore.id}
              onChange={(e) => {
                onSelectStore(e.target.value);
                const st = stores.find((s) => s.id === e.target.value);
                if (st) {
                  setEditStoreName(st.name);
                  setEditStoreDesc(st.description);
                  setEditStorePhone(st.phone);
                  setEditStoreTelegram(st.telegram);
                  setEditStoreInstagram(st.instagram);
                  setEditStoreWebsite(st.website);
                  setEditStoreAddress(st.address);
                  setEditStoreWorkHours(st.workHours);
                  setEditStoreLogo(st.logo);
                  setEditStoreBanner(st.banner);
                }
              }}
              className="bg-white/80 border border-slate-200 rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {stores.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setIsCreatingStore(true)}
            className="mt-4 md:mt-0 flex items-center justify-center gap-1 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl shadow-sm transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Yangi do‘kon ochish</span>
          </button>
        </div>
      </div>

      {/* Create store modal/card */}
      {isCreatingStore && (
        <div className="bg-gradient-to-br from-slate-900/10 to-teal-900/10 backdrop-blur-2xl p-6 rounded-3xl border border-white/70 shadow-lg relative">
          <button
            onClick={() => setIsCreatingStore(false)}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
          >
            &times;
          </button>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-teal-600 animate-spin" />
            <h3 className="text-base font-bold text-slate-800">Yangi Biznes katalog sahifasini ro'yxatdan o'tkazish</h3>
          </div>
          <form onSubmit={handleCreateStoreSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Do'kon nomi *</label>
              <input
                type="text"
                required
                placeholder="Masalan: Elite Furniture"
                value={newStoreName}
                onChange={(e) => setNewStoreName(e.target.value)}
                className="w-full text-sm bg-white/80 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Telefon raqami *</label>
              <input
                type="text"
                required
                placeholder="Masalan: +998 90 123 45 67"
                value={newStorePhone}
                onChange={(e) => setNewStorePhone(e.target.value)}
                className="w-full text-sm bg-white/80 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">Biznes tavsifi</label>
              <textarea
                placeholder="Biznesingiz haqida asosiy ma'lumotlar"
                value={newStoreDesc}
                onChange={(e) => setNewStoreDesc(e.target.value)}
                className="w-full text-sm bg-white/80 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 h-20 resize-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">Katalog manzili</label>
              <input
                type="text"
                placeholder="Sotish ofisi yoki do'kon manzili"
                value={newStoreAddress}
                onChange={(e) => setNewStoreAddress(e.target.value)}
                className="w-full text-sm bg-white/80 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2"
              />
            </div>
            <div className="md:col-span-2 flex justify-end gap-2 mt-2">
              <button
                type="button"
                onClick={() => setIsCreatingStore(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-500 hover:bg-slate-100 transition"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-md transition"
              >
                Yaratish va o'tish
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tabs list */}
      <div className="flex border-b border-slate-200/50 pb-px gap-2 overflow-x-auto">
        {[
          { id: "stats", label: "Statistikalar & QR Kod", icon: LayoutDashboard },
          { id: "products", label: `Mahsulotlarni Boshqarish (${activeStoreProducts.length})`, icon: ShoppingBag },
          { id: "profile", label: "Taqdimot & Profil Sozlamalari", icon: Settings },
          { id: "tariff", label: "Tarif Rejalari (Monetizatsiya)", icon: DollarSign }
        ].map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold tracking-wide whitespace-nowrap transition-all border-b-2 ${
                activeTab === tab.id
                  ? "border-teal-500 text-teal-600 bg-teal-50/20"
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
              }`}
            >
              <IconComponent className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}

      {/* 1. STATS & QR */}
      {activeTab === "stats" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Cards row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-white/50 p-5 rounded-2xl border border-white/40 shadow-sm flex flex-col justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Umumiy ko‘rishlar</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-800">{totalViews.toLocaleString()}</span>
                  <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +14%
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Oxirgi 7 kunlik o'sish</p>
              </div>

              <div className="bg-white/50 p-5 rounded-2xl border border-white/40 shadow-sm flex flex-col justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mijozlar obunalari</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-800">{currentStore.subscribers.toLocaleString()}</span>
                  <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +8%
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Kuzatayotgan foydalanuvchilar</p>
              </div>

              <div className="bg-white/50 p-5 rounded-2xl border border-white/40 shadow-sm col-span-2 sm:col-span-1 flex flex-col justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Yoqtirishlar (Likes)</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-800">{totalLikes.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Mahsulotlarga reaksiyalar</p>
              </div>
            </div>

            {/* Simulated Charts using SVGs */}
            <div className="bg-white/50 p-6 rounded-3xl border border-white/40 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Haftalik ko‘rishlar grafigi</h3>
                  <p className="text-xs text-slate-500">Mijozlarning do‘kon sahifasi va mahsulotlardagi faolligi</p>
                </div>
                <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">Oxirgi haftalik hisobot</span>
              </div>

              {/* Graphic container */}
              <div className="pt-2">
                <svg className="w-full h-44 text-teal-500" viewBox="0 0 500 150">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(20, 184, 166)" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="rgb(20, 184, 166)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="500" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1="60" x2="500" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1="130" x2="500" y2="130" stroke="#f1f5f9" strokeWidth="1.5" />

                  {/* Chart Path Area */}
                  <path
                    d="M 20 120 Q 80 110 140 70 T 260 40 T 380 90 T 480 30 L 480 130 L 20 130 Z"
                    fill="url(#chartGradient)"
                  />
                  {/* Chart Line */}
                  <path
                    d="M 20 120 Q 80 110 140 70 T 260 40 T 380 90 T 480 30"
                    fill="none"
                    stroke="rgb(13, 148, 136)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Nodes */}
                  <circle cx="140" cy="70" r="5" fill="white" stroke="rgb(13, 148, 136)" strokeWidth="2.5" />
                  <circle cx="260" cy="40" r="5" fill="white" stroke="rgb(13, 148, 136)" strokeWidth="2.5" />
                  <circle cx="380" cy="90" r="5" fill="white" stroke="rgb(13, 148, 136)" strokeWidth="2.5" />
                  <circle cx="480" cy="30" r="5" fill="white" stroke="rgb(13, 148, 136)" strokeWidth="2.5" />

                  {/* Daily Tlabels below */}
                  <foreignObject x="10" y="134" width="40" height="20">
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">Dush</span>
                  </foreignObject>
                  <foreignObject x="85" y="134" width="40" height="20">
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">Sesh</span>
                  </foreignObject>
                  <foreignObject x="160" y="134" width="40" height="20">
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">Chor</span>
                  </foreignObject>
                  <foreignObject x="235" y="134" width="40" height="20">
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">Pay</span>
                  </foreignObject>
                  <foreignObject x="310" y="134" width="40" height="20">
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">Jum</span>
                  </foreignObject>
                  <foreignObject x="385" y="134" width="40" height="20">
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">Shan</span>
                  </foreignObject>
                  <foreignObject x="455" y="134" width="40" height="20">
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">Yak</span>
                  </foreignObject>
                </svg>
              </div>

              {/* Advanced business statistics */}
              {isBiznes ? (
                <div className="bg-gradient-to-r from-amber-50 to-amber-100/50 p-4 rounded-2xl border border-amber-200/50 mt-4 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-amber-800">Biznes Kengaytirilgan Analitika</h4>
                    <p className="text-[11px] text-amber-700/80 leading-relaxed mt-0.5">
                      Ushbu oyda do‘kon havolangiz orqali <strong>112 ta premium mijoz</strong> kelgan. Foydalanuvchilar orasida eng faol qidiruv kalit so‘zlari: <em>Mebel, Elegant dizaynlar, Chegirmalar.</em>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100/80 text-center mt-3">
                  <p className="text-xs text-slate-500">
                    Batafsil analitika, qidiruv kalit so'zlari va konversiya ko'rsatkichlarini ko'rish uchun <strong>Biznes tarifiga</strong> o'ting.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* QR Generator Section */}
          <div className="space-y-6">
            <div className="bg-white/50 p-6 rounded-3xl border border-white/40 shadow-sm flex flex-col items-center">
              <h3 className="font-bold text-slate-800 text-sm mb-1 text-center">Do‘kon Shaxsiy QR Kodi</h3>
              <p className="text-xs text-slate-500 text-center mb-4">Ushbu kodni chop etib burchagingizga yoki mahsulotlarga ilasiz, mijozlar telefon kamerasi orqali vitrinangizga darhol o'tadilar.</p>
              
              <QRGenerator
                url={`https://rastoo.uz/store/${currentStore.id}`}
                title={currentStore.name}
                subtitle="Biznes Vitrinasi"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. PRODUCT CRUD */}
      {activeTab === "products" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div>
              <h3 className="font-bold text-slate-800 text-base">Mahsulotlar Katalogi ({activeStoreProducts.length})</h3>
              <p className="text-xs text-slate-500">Mijozlar ko'ra oladigan barcha professional mahsulotlaringiz vitrinasi</p>
            </div>
            
            <button
              onClick={startAddProduct}
              id="owner-add-product-btn"
              className="flex items-center justify-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-md transition shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Yangi mahsulot qo‘shish</span>
            </button>
          </div>

          {/* Add / Edit Form Modal-like design overlay if active */}
          {isAddingProduct && (
            <div className="bg-slate-50/80 border border-slate-200/50 p-6 rounded-3xl space-y-4 relative">
              <button
                onClick={() => setIsAddingProduct(false)}
                className="absolute top-4 right-4 text-slate-500 hover:text-slate-700 font-bold text-lg"
              >
                &times;
              </button>
              <h4 className="font-bold text-slate-800 text-sm">
                {editingProduct ? `Tahrirlash: ${editingProduct.name}` : "Yangi mahsulot ma'lumotlarini to'ldiring"}
              </h4>

              <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Mahsulot nomi *</label>
                    <input
                      type="text"
                      required
                      placeholder="Masalan: Italiya Terisidan Erkaklar Poyabzali"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Narxi (UZS) *</label>
                      <input
                        type="number"
                        required
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(Number(e.target.value))}
                        className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Mahsulot Kodi *</label>
                      <input
                        type="text"
                        required
                        placeholder="Masalan: DF-101"
                        value={newProdCode}
                        onChange={(e) => setNewProdCode(e.target.value)}
                        className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Kategoriya</label>
                      <select
                        value={newProdCat}
                        onChange={(e) => setNewProdCat(e.target.value as Category)}
                        className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3 py-2"
                      >
                        {Object.values(Category).map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Holati (Status)</label>
                      <select
                        value={newProdStatus}
                        onChange={(e) => setNewProdStatus(e.target.value as any)}
                        className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3 py-2"
                      >
                        <option value="Sotuvda">Sotuvda</option>
                        <option value="Tugagan">Tugagan (Tugadi)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Tavsif (Tafsilotlar) *</label>
                    <textarea
                      required
                      placeholder="Material tarkibi, o'lchamlari, yetkazib berish va o'rnatish shartlari..."
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 h-24 resize-none"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Rasm Havolasi (URL)</label>
                    <input
                      type="text"
                      placeholder="Unsplash yoki rasmlar hostingidagi havola"
                      value={newProdImage}
                      onChange={(e) => setNewProdImage(e.target.value)}
                      className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2"
                    />
                    <div className="mt-2 w-full h-28 rounded-xl ring-1 ring-slate-200 overflow-hidden bg-slate-100 flex items-center justify-center">
                      {newProdImage ? (
                        <img src={newProdImage} alt="Oldindan ko'rish" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[11px] text-slate-400">Rasm o'rnatilmagan</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1.5 justify-between">
                      <span>Video Havola (YouTube)</span>
                      {!isPremiumOrBiz && (
                        <span className="text-[9px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">Premium</span>
                      )}
                    </label>
                    <input
                      type="text"
                      disabled={!isPremiumOrBiz}
                      placeholder={isPremiumOrBiz ? "Masalan: https://youtube.com/..." : "Premium tarifida ruxsat beriladi"}
                      value={newProdVideo}
                      onChange={(e) => setNewProdVideo(e.target.value)}
                      className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 disabled:bg-slate-200 disabled:text-slate-400 font-mono"
                    />
                  </div>
                </div>

                <div className="md:col-span-3 flex justify-end gap-2 pt-2 border-t border-slate-200/50">
                  <button
                    type="button"
                    onClick={() => setIsAddingProduct(false)}
                    className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-500 hover:bg-slate-100 transition"
                  >
                    Bekor qilish
                  </button>
                  <button
                    type="submit"
                    className="bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-md transition"
                  >
                    Saqlash
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Grid list of active products */}
          {activeStoreProducts.length === 0 ? (
            <div className="bg-white/40 border border-dashed border-slate-200 py-10 text-center rounded-3xl flex flex-col items-center">
              <p className="text-sm font-semibold text-slate-600">Sizda hali birorta ham mahsulot qo‘shilmagan</p>
              <p className="text-xs text-slate-400 mt-1 max-w-sm">Mijozlar buyurtma berishlari uchun birinchi mahsulotingizni joylashtiring!</p>
              <button
                onClick={startAddProduct}
                className="mt-4 bg-teal-50 text-teal-700 hover:bg-teal-100 font-bold text-xs px-4 py-2 rounded-xl transition"
              >
                Hozir qo'shish
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeStoreProducts.map((p) => (
                <div key={p.id} className="bg-white/50 border border-white/50 p-4 rounded-2xl shadow-sm flex gap-3.5 hover:shadow-md transition">
                  <img src={p.image} alt={p.name} className="w-20 h-20 rounded-xl object-cover ring-1 ring-slate-100 shrink-0" />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{p.category}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          p.status === "Sotuvda" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                        }`}>
                          {p.status}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-800 truncate mt-1">{p.name}</h4>
                      <p className="text-xs font-bold text-teal-600 mt-1">{p.price.toLocaleString()} {p.currency}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/40">
                      <span className="text-[10px] text-slate-400 font-mono">Kod: {p.code}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => startEditProduct(p)}
                          className="p-1 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded transition"
                          title="Tahrirlash"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm("Haqiqatan ham ushbu mahsulotni o'chirib tashlamoqchimisiz?")) {
                              onDeleteProduct(p.id);
                              alert("Mahsulot o'chirib yuborildi.");
                            }
                          }}
                          className="p-1 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded transition"
                          title="O'chirish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. PROFILE EDITOR */}
      {activeTab === "profile" && (
        <form onSubmit={handleSaveProfile} className="bg-white/50 p-6 rounded-3xl border border-white/40 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200/50 pb-3">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Do‘kon Taqdimot Ma'lumotlarini Sozlash</h3>
              <p className="text-xs text-slate-500">Ushbu ma'lumotlar mijozlar kiradigan do‘konning tashqi sahifasida aks etadi.</p>
            </div>
            <button
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow transition"
            >
              Saqlash va yangilash
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Logo Havolasi (URL)</label>
              <input
                type="text"
                value={editStoreLogo}
                onChange={(e) => setEditStoreLogo(e.target.value)}
                className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Banner Havolasi (URL)</label>
              <input
                type="text"
                value={editStoreBanner}
                onChange={(e) => setEditStoreBanner(e.target.value)}
                className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Do'kon nomi *</label>
              <input
                type="text"
                required
                value={editStoreName}
                onChange={(e) => setEditStoreName(e.target.value)}
                className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Telefon raqami *</label>
              <input
                type="text"
                required
                value={editStorePhone}
                onChange={(e) => setEditStorePhone(e.target.value)}
                className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 font-mono"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 mb-1">Do‘kon haqida umumiy tavsif *</label>
              <textarea
                required
                value={editStoreDesc}
                onChange={(e) => setEditStoreDesc(e.target.value)}
                className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 h-20 resize-none"
              />
            </div>

            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Telegram Havolasi (URL)</label>
                <input
                  type="text"
                  value={editStoreTelegram}
                  onChange={(e) => setEditStoreTelegram(e.target.value)}
                  placeholder="https://t.me/kanal_nomi"
                  className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Instagram Havolasi (URL)</label>
                <input
                  type="text"
                  value={editStoreInstagram}
                  onChange={(e) => setEditStoreInstagram(e.target.value)}
                  placeholder="https://instagram.com/profil_nomi"
                  className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Veb-sayt (Agar bor bo'lsa)</label>
                <input
                  type="text"
                  value={editStoreWebsite}
                  onChange={(e) => setEditStoreWebsite(e.target.value)}
                  placeholder="https://biznes.uz"
                  className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Manzil koordinatasi yoki matni *</label>
              <input
                type="text"
                required
                value={editStoreAddress}
                onChange={(e) => setEditStoreAddress(e.target.value)}
                className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Ish vaqti tavsifi *</label>
              <input
                type="text"
                required
                value={editStoreWorkHours}
                onChange={(e) => setEditStoreWorkHours(e.target.value)}
                className="w-full text-sm bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2"
              />
            </div>
          </div>
        </form>
      )}

      {/* 4. MONETIZATION PLANS */}
      {activeTab === "tariff" && (
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h3 className="font-extrabold text-slate-800 text-lg">Biznesingiz uchun eng ma‘qul tarifni tanlang</h3>
            <p className="text-xs text-slate-500">RASTOO orqali mahsulotlaringizni butun O‘zbekistondagi xaridorlarga shaffof va professional ko‘rinishda yetkazing.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tariff Bepul */}
            <div className={`bg-white/50 border rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition relative ${
              currentStore.tariff === TariffPlan.Bepul ? "ring-2 ring-teal-500/50 bg-teal-50/5" : "border-slate-200"
            }`}>
              {currentStore.tariff === TariffPlan.Bepul && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-600 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow">Sizning faol tarifingiz</span>
              )}
              <div>
                <h4 className="font-extrabold text-slate-800 text-base">Bepul</h4>
                <p className="text-xs text-slate-400 mt-1">Sinfiy vitrinani sinab ko'rish va kichik do'konlar uchun boshlang'ich imkoniyat.</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-800">0</span>
                  <span className="text-xs text-slate-500 font-semibold">so‘m / umrbod</span>
                </div>

                <ul className="mt-6 space-y-2.5 text-xs text-slate-600 border-t border-slate-100 pt-4">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                    <span>Maksimal 10 tagacha mahsulot</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-400 line-through">
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                    <span>Mahsulotlarga video yuklash</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-400 line-through">
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                    <span>Batafsil ko'rishlar statistikasi</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-400 line-through">
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                    <span>Top reklamalarda ko'rinish</span>
                  </li>
                </ul>
              </div>

              {currentStore.tariff !== TariffPlan.Bepul && (
                <button
                  onClick={() => {
                    onUpgradeTariff(currentStore.id, TariffPlan.Bepul);
                    alert("Bepul tarifga o'tildi (Xavfsiz pasaytirish)!");
                  }}
                  className="mt-8 w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2.5 rounded-xl transition"
                >
                  Ushbu tarifga o'tish
                </button>
              )}
            </div>

            {/* Tariff Premium */}
            <div className={`bg-gradient-to-b from-white/70 to-purple-50/10 border rounded-3xl p-6 shadow flex flex-col justify-between hover:shadow-lg transition relative ${
              currentStore.tariff === TariffPlan.Premium ? "ring-2 ring-purple-500 bg-purple-50/5 border-purple-200" : "border-slate-200"
            }`}>
              {currentStore.tariff === TariffPlan.Premium && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow">Sizning faol tarifingiz</span>
              )}
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-purple-800 text-base flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-purple-600 fill-purple-600" />
                    <span>Premium</span>
                  </h4>
                  <span className="bg-purple-100 text-purple-800 font-black text-[9px] uppercase px-2 py-0.5 rounded-md">Ko‘p Sotiladigan</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">O‘sib borayotgan savdo va rivojlanayotgan brend do‘konlar uchun ideal yechim.</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-800">199,000</span>
                  <span className="text-xs text-slate-500 font-semibold">so‘m / oyiga</span>
                </div>

                <ul className="mt-6 space-y-2.5 text-xs text-slate-600 border-t border-purple-100 pt-4">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    <span className="font-semibold text-slate-700">Cheksiz miqdorda mahsulotlar</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    <span>Mahsulotlarga video havola yuklash</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    <span>Tizimli ko'rishlar statistikasi</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    <span>Top-ishlab chiqaruvchilar orasida chiqish</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-400 line-through">
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                    <span>Haftalik maxsus reklama panellari</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => {
                  onUpgradeTariff(currentStore.id, TariffPlan.Premium);
                  alert("Premium rejasiga a'zo bo'lindi! Barcha Premium imkoniyatlar blokdan ochildi (Simulyatsiya).");
                }}
                className={`mt-8 w-full font-bold text-xs py-2.5 rounded-xl transition ${
                  currentStore.tariff === TariffPlan.Premium
                    ? "bg-purple-100 text-purple-800 cursor-default"
                    : "bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20"
                }`}
              >
                {currentStore.tariff === TariffPlan.Premium ? "A'zo bo'lingan" : "Premium tarifga o'tish"}
              </button>
            </div>

            {/* Tariff Biznes */}
            <div className={`bg-gradient-to-b from-white/70 to-amber-50/10 border rounded-3xl p-6 shadow flex flex-col justify-between hover:shadow-lg transition relative ${
              currentStore.tariff === TariffPlan.Biznes ? "ring-2 ring-amber-500 bg-amber-50/5 border-amber-200" : "border-slate-200"
            }`}>
              {currentStore.tariff === TariffPlan.Biznes && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-600 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow">Sizning faol tarifingiz</span>
              )}
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-amber-800 text-base flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-amber-600 fill-amber-300" />
                    <span>Biznes</span>
                  </h4>
                  <span className="bg-amber-100 text-amber-800 font-black text-[9px] uppercase px-2 py-0.5 rounded-md">Maksimal status</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Yetakchi ishlab chiqaruvchilar va keng tarmoqli do‘kon zanjirlari uchun VIP paket.</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-800">399,000</span>
                  <span className="text-xs text-slate-500 font-semibold">so‘m / oyiga</span>
                </div>

                <ul className="mt-6 space-y-2.5 text-xs text-slate-600 border-t border-amber-200 pt-4">
                  <li className="flex items-center gap-2 text-slate-800 font-bold">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    <span>Barcha Premium imkoniyatlar</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    <span>Maxsus do‘kon VIP nishoni</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    <span className="font-semibold text-slate-700">Katalogda Top-reklama o'rni</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    <span>Kengaytirilgan Biznes tavsiyalar analitikasi</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    <span>Mijozlar bilan onlayn shartnoma havolalari</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => {
                  onUpgradeTariff(currentStore.id, TariffPlan.Biznes);
                  alert("Biznes VIP toifasiga muvaffaqiyatli a'zo bo'lindi! Cheksiz top-ko'rinish va nishonlar faollashdi (Simulyatsiya)!");
                }}
                className={`mt-8 w-full font-bold text-xs py-2.5 rounded-xl transition ${
                  currentStore.tariff === TariffPlan.Biznes
                    ? "bg-amber-100 text-amber-800 cursor-default"
                    : "bg-amber-600 hover:bg-amber-700 text-white shadow-md shadow-amber-500/20"
                }`}
              >
                {currentStore.tariff === TariffPlan.Biznes ? "A'zo bo'lingan" : "Biznes tarifga o'tish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
