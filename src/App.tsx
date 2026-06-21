/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Category,
  TariffPlan,
  Store,
  Product,
  Message,
  ChatSession,
  AdCampaign
} from "./types";
import {
  INITIAL_STORES,
  INITIAL_PRODUCTS,
  CATEGORY_ICONS
} from "./data";
import {
  Home,
  Grid,
  Layers,
  Store as StoreIcon,
  Heart,
  MessageSquare,
  User,
  ShieldCheck,
  Search,
  Filter,
  Check,
  Phone,
  Send,
  ExternalLink,
  ChevronRight,
  Share2,
  Bell,
  Sparkles,
  Zap,
  MapPin,
  Clock,
  Eye,
  Info,
  Calendar,
  X,
  Plus,
  ArrowRight,
  Award
} from "lucide-react";

import QRGenerator from "./components/QRGenerator";
import ChatWindow from "./components/ChatWindow";
import StoreOwnerHub from "./components/StoreOwnerHub";
import AdminPanel from "./components/AdminPanel";

// Sample promo campaign banner data
const INITIAL_CAMPAIGNS: AdCampaign[] = [
  {
    id: "AD-001",
    title: "Yozgi Mebel Chegirmasi — DAM Furniture daho loyihalarga 25% gacha chegirma e‘lon qildi!",
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200&h=400",
    link: "dam-furniture",
    clicks: 124,
    status: "Active"
  },
  {
    id: "AD-002",
    title: "TEXNO-SMART bilan yangi o‘quv yiliga tayyorlaning! Noutbuklar va planshetlar muddatli to‘lovga.",
    imageUrl: "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?auto=format&fit=crop&q=80&w=1200&h=400",
    link: "texno-smart",
    clicks: 86,
    status: "Active"
  }
];

export default function App() {
  // -------------------------------------------------------------
  // STATE MANAGEMENT
  // -------------------------------------------------------------
  const [stores, setStores] = useState<Store[]>(() => {
    const saved = localStorage.getItem("rastoo_stores");
    return saved ? JSON.parse(saved) : INITIAL_STORES;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("rastoo_products");
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [adCampaigns, setAdCampaigns] = useState<AdCampaign[]>(() => {
    const saved = localStorage.getItem("rastoo_ads");
    return saved ? JSON.parse(saved) : INITIAL_CAMPAIGNS;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("rastoo_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [subscribedStores, setSubscribedStores] = useState<string[]>(() => {
    const saved = localStorage.getItem("rastoo_subscriptions");
    return saved ? JSON.parse(saved) : [];
  });

  const [chatSessions, setChatSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem("rastoo_chats");
    return saved ? JSON.parse(saved) : [];
  });

  // Current active viewport tab
  const [activeSection, setActiveSection] = useState<
    "bosh" | "katalog" | "kategoriyalar" | "dokonlar" | "sevimlilar" | "chat" | "profil" | "admin"
  >("bosh");

  // Filters & search
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "Barchasi">("Barchasi");
  const [priceFloor, setPriceFloor] = useState<number>(0);
  const [priceCeiling, setPriceCeiling] = useState<number>(30000000);
  const [catalogStoreId, setCatalogStoreId] = useState<string | "Barchasi">("Barchasi");

  // Overlays
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);

  // Active chat session inside the Buyer-store dialog
  const [activeChatStore, setActiveChatStore] = useState<Store | null>(null);
  const [activeChatProduct, setActiveChatProduct] = useState<Product | null>(null);

  // Active store id for Store Owner Hub (Defaults to the first store, e.g., 'dam-furniture')
  const [activeOwnerStoreId, setActiveOwnerStoreId] = useState<string>("dam-furniture");

  // Local storage synchronization
  useEffect(() => {
    localStorage.setItem("rastoo_stores", JSON.stringify(stores));
  }, [stores]);

  useEffect(() => {
    localStorage.setItem("rastoo_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("rastoo_ads", JSON.stringify(adCampaigns));
  }, [adCampaigns]);

  useEffect(() => {
    localStorage.setItem("rastoo_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("rastoo_subscriptions", JSON.stringify(subscribedStores));
  }, [subscribedStores]);

  useEffect(() => {
    localStorage.setItem("rastoo_chats", JSON.stringify(chatSessions));
  }, [chatSessions]);

  // Handle active visitor counts increments
  const viewProduct = (product: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, views: p.views + 1 } : p))
    );
    setSelectedProduct({ ...product, views: product.views + 1 });
  };

  const viewStore = (store: Store) => {
    setStores((prev) =>
      prev.map((s) => (s.id === store.id ? { ...s, views: s.views + 1 } : s))
    );
    setSelectedStore({ ...store, views: store.views + 1 });
  };

  // Toggle favorite
  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const isFav = prev.includes(productId);
      let updated;
      if (isFav) {
        updated = prev.filter((id) => id !== productId);
        // Decrease product likes
        setProducts((pList) =>
          pList.map((p) => (p.id === productId ? { ...p, likes: Math.max(0, p.likes - 1) } : p))
        );
      } else {
        updated = [...prev, productId];
        // Increase product likes
        setProducts((pList) =>
          pList.map((p) => (p.id === productId ? { ...p, likes: p.likes + 1 } : p))
        );
      }
      return updated;
    });
  };

  // Toggle follow/subscribe store
  const toggleSubscription = (storeId: string) => {
    setSubscribedStores((prev) => {
      const isSub = prev.includes(storeId);
      let updated;
      if (isSub) {
        updated = prev.filter((id) => id !== storeId);
        setStores((sList) =>
          sList.map((s) => (s.id === storeId ? { ...s, subscribers: Math.max(0, s.subscribers - 1) } : s))
        );
      } else {
        updated = [...prev, storeId];
        setStores((sList) =>
          sList.map((s) => (s.id === storeId ? { ...s, subscribers: s.subscribers + 1 } : s))
        );
      }
      return updated;
    });
  };

  // Add message to chat session
  const addMessageToSession = (storeId: string, message: Message) => {
    setChatSessions((prev) => {
      const existing = prev.find((s) => s.storeId === storeId);
      if (existing) {
        return prev.map((s) =>
          s.storeId === storeId
            ? {
                ...s,
                lastMessage: message.text,
                unreadCount: message.sender === "store" ? s.unreadCount + 1 : 0,
                messages: [...s.messages, message]
              }
            : s
        );
      } else {
        return [
          ...prev,
          {
            id: `session-${storeId}`,
            storeId,
            lastMessage: message.text,
            unreadCount: message.sender === "store" ? 1 : 0,
            messages: [message]
          }
        ];
      }
    });
  };

  // -------------------------------------------------------------
  // OPERATIONAL CRUDS (For Business Dashboard & Admin Panel)
  // -------------------------------------------------------------
  const handleDeleteStore = (storeId: string) => {
    setStores((prev) => prev.filter((s) => s.id !== storeId));
    setProducts((prev) => prev.filter((p) => p.storeId !== storeId));
  };

  const handleToggleStoreFeatured = (storeId: string) => {
    setStores((prev) =>
      prev.map((s) => (s.id === storeId ? { ...s, featured: !s.featured } : s))
    );
  };

  const handleAddStore = (newStore: Store) => {
    setStores((prev) => [...prev, newStore]);
  };

  const handleUpdateStore = (updatedStore: Store) => {
    setStores((prev) =>
      prev.map((s) => (s.id === updatedStore.id ? updatedStore : s))
    );
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleUpgradeStoreTariff = (storeId: string, plan: TariffPlan) => {
    setStores((prev) =>
      prev.map((s) => (s.id === storeId ? { ...s, tariff: plan } : s))
    );
  };

  const handleAddAdCampaign = (camp: AdCampaign) => {
    setAdCampaigns((prev) => [camp, ...prev]);
  };

  const handleDeleteAdCampaign = (campId: string) => {
    setAdCampaigns((prev) => prev.filter((acc) => acc.id !== campId));
  };

  // -------------------------------------------------------------
  // FILTERS ALGORITHMS
  // -------------------------------------------------------------
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "Barchasi" || p.category === selectedCategory;
    const matchesStore =
      catalogStoreId === "Barchasi" ? true : p.storeId === catalogStoreId;
    const matchesPrice = p.price >= priceFloor && p.price <= priceCeiling;

    return matchesSearch && matchesCategory && matchesStore && matchesPrice;
  });

  const activeChatSessionMessages =
    activeChatStore ? chatSessions.find((s) => s.storeId === activeChatStore.id)?.messages || [] : [];

  return (
    <div className="relative min-h-screen bg-slate-50/80 overflow-x-hidden font-sans text-slate-750 pb-20 sm:pb-24">
      
      {/* -------------------------------------------------------------
          LIQUID GLASS VISUAL BACKGROUND
          ------------------------------------------------------------- */}
      <div className="absolute top-[-10%] left-[-15%] w-[80vw] h-[80vw] sm:w-[50vw] sm:h-[50vw] rounded-full bg-gradient-to-tr from-cyan-300/20 to-teal-400/25 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute top-[40%] right-[-10%] w-[70vw] h-[70vw] sm:w-[45vw] sm:h-[45vw] rounded-full bg-gradient-to-br from-purple-200/25 via-pink-200/20 to-teal-200/20 blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: "2.5s" }} />
      <div className="absolute bottom-[-10%] left-[10%] w-[60vw] h-[60vw] sm:w-[40vw] sm:h-[40vw] rounded-full bg-gradient-to-br from-teal-300/15 via-cyan-100/10 to-transparent blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: "1s" }} />

      {/* HEADER BAR */}
      <header className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-2xl border-b border-white/50 shadow-sm" id="main-header">
        <div className="max-w-7xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Logo & Platform Name */}
          <button
            onClick={() => {
              setActiveSection("bosh");
              setSearchQuery("");
              setSelectedCategory("Barchasi");
            }}
            id="header-brand-logo"
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 shadow-lg shadow-teal-500/20 flex items-center justify-center text-white font-black text-xl tracking-tight relative overflow-hidden">
              <span className="relative z-10">R</span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition duration-300" />
            </div>
            <div className="text-left">
              <h1 className="font-black text-lg sm:text-xl tracking-wider text-slate-800 bg-clip-text text-transparent bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-700">
                RASTOO
              </h1>
              <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 block tracking-widest uppercase mt-[-2px]">
                Biznes Katalogi
              </span>
            </div>
          </button>

          {/* Quick Stats Summary / Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Quick Demo Toggle Context Badge */}
            <span className="hidden leading-none xl:inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100/80 backdrop-blur-md rounded-xl text-xs font-semibold text-slate-600 border border-slate-200/50">
              <Award className="w-4 h-4 text-teal-600" />
              <span>Premium Katalogni Sinab Ko'rish</span>
            </span>

            {/* Notification placeholder */}
            <button
              onClick={() => alert("Sizda yangi xabarnomalar mavjud emas. RASTOO platformasiga xush kelibsiz!")}
              className="p-2 sm:p-2.5 rounded-xl border border-white/60 bg-white/60 hover:bg-white text-slate-600 hover:text-slate-800 shadow-sm transition relative"
              id="header-notif-bell"
            >
              <Bell className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-teal-500 rounded-full animate-ping" />
            </button>

            {/* Quick Store Owner Switch Shortcut */}
            <button
              onClick={() => setActiveSection("profil")}
              id="header-nav-owner-btn"
              className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition border border-teal-500/30 bg-teal-50/50 text-teal-700 hover:bg-teal-500 hover:text-white"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Sotuvchi Kabineti</span>
            </button>

            <button
              onClick={() => setActiveSection("admin")}
              id="header-nav-admin-btn"
              className="p-2 sm:px-3 sm:py-2 flex items-center gap-1.5 rounded-xl text-xs font-bold border border-slate-200/50 bg-slate-150 text-slate-600 hover:bg-slate-800 hover:text-white transition"
              title="Admin Panel"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:py-8" id="primary-content-body">
        
        {/* ANIMATED SECTION TRANSITIONS */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-8"
          >
            
            {/* 1. BOSH SAHIFA (HOME) */}
            {activeSection === "bosh" && (
              <div className="space-y-8">
                
                {/* HERO BANNER SECTION WITH INTEGRATED ADS */}
                <div className="relative overflow-hidden rounded-3xl border border-white/50 bg-gradient-to-br from-slate-900/90 via-slate-800/80 to-teal-900/40 text-white min-h-[220px] sm:min-h-[340px] flex flex-col justify-between p-6 sm:p-10 shadow-xl" id="home-hero-banner">
                  
                  {/* Floating particles background inside banner */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-slate-900 pointer-events-none" />
                  
                  <div className="relative z-10 max-w-lg mt-auto space-y-3">
                    <span className="bg-teal-500 text-white font-extrabold text-[10px] sm:text-xs uppercase px-3 py-1 rounded-full tracking-wider inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Yangi O‘zbek Raqamli Vitrinasi
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                      Mijozingiz uchun ideal shaxsiy do‘kon vitrinasi va QR Code
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm sm:max-w-md">
                      Barcha turdagi mebel, maishiy texnika, elektronika va kiyim-kechak do‘konlari uchun yagona professional katalog platformasi.
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center gap-3 mt-6">
                    <button
                      onClick={() => setActiveSection("katalog")}
                      id="hero-go-catalog-btn"
                      className="bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-xs sm:text-sm px-5 py-3 rounded-2xl flex items-center gap-2 shadow-lg transition"
                    >
                      <span>Katalogni ko‘rish</span>
                      <ArrowRight className="w-4 h-4 text-teal-600" />
                    </button>
                    <button
                      onClick={() => setActiveSection("profil")}
                      className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-2xl border border-white/20 transition"
                    >
                      Do‘kon qo‘shish (Bepul)
                    </button>
                  </div>
                </div>

                {/* FEATURED CATEGORIES SECTION */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-black text-slate-800 tracking-tight">Kategoriyalar</h3>
                      <p className="text-xs text-slate-500">Biznesingiz yo‘nalishi bo‘yicha kerakli mahsulotlarni qidiring</p>
                    </div>
                    <button
                      onClick={() => setActiveSection("kategoriyalar")}
                      className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
                    >
                      <span>Barchasini ko‘rish</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Desktop Category Grid / Side Slider */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3.5" id="home-categories-grid">
                    {Object.values(Category).slice(0, 6).map((cat) => {
                      const count = products.filter((p) => p.category === cat).length;
                      return (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedCategory(cat);
                            setActiveSection("katalog");
                          }}
                          className="bg-white/55 hover:bg-white/95 border border-white/50 backdrop-blur-md rounded-2xl p-4 text-center hover:shadow-md hover:-translate-y-0.5 transition flex flex-col items-center justify-center gap-2"
                        >
                          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                            <Layers className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-xs text-slate-800 line-clamp-1">{cat}</p>
                            <span className="text-[10px] text-slate-400 mt-0.5 block">{count} mahsulot</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ADVERTISING PROMO CAROUSEL / HIGHLIGHT (Admin-controlled) */}
                {adCampaigns.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-teal-500" />
                      <span>Tavsiya qilingan aksiyalar (Sotuvchi reklamalari)</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {adCampaigns.map((ad) => {
                        const relStore = stores.find((s) => s.id === ad.link);
                        return (
                          <div
                            key={ad.id}
                            className="relative overflow-hidden rounded-3xl border border-white/50 bg-gradient-to-br from-white/70 to-teal-50/5 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4"
                          >
                            <div className="absolute top-3 right-3 bg-teal-500 text-white font-extrabold text-[9px] uppercase tracking-wide px-2 py-0.5 rounded">
                              Reklama
                            </div>
                            <div className="flex gap-4 items-center">
                              <img src={ad.imageUrl} alt={ad.title} className="w-20 h-20 rounded-2xl object-cover shrink-0 ring-4 ring-slate-100" />
                              <div className="space-y-1">
                                <h4 className="font-bold text-slate-800 text-xs sm:text-sm line-clamp-2 leading-snug">{ad.title}</h4>
                                <p className="text-[10px] text-slate-400">RASTOO homiylik tarmog‘i</p>
                              </div>
                            </div>
                            <div className="flex justify-end pt-3 border-t border-slate-100">
                              <button
                                onClick={() => {
                                  // Find the linked store
                                  if (relStore) {
                                    viewStore(relStore);
                                  } else {
                                    setActiveSection("katalog");
                                  }
                                }}
                                className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-3.5 py-1.8 rounded-xl transition"
                              >
                                <span>Do‘kon sahifasini ochish</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* RECOMMENDED STORES (Do'konlar) AND TOP ITEMS */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Stores List column */}
                  <div className="lg:col-span-1 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-extrabold text-slate-850 text-base tracking-tight">VIP & TOP Do‘konlar</h3>
                      <button onClick={() => setActiveSection("dokonlar")} className="text-xs font-bold text-teal-600 hover:underline">barchasi</button>
                    </div>

                    <div className="space-y-3">
                      {stores.map((st) => (
                        <div
                          key={st.id}
                          onClick={() => viewStore(st)}
                          className="bg-white/60 hover:bg-white/95 border border-white/50 backdrop-blur-md p-3.5 rounded-2xl shadow-xs hover:shadow-md transition cursor-pointer flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={st.logo} alt={st.name} className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-100/50" />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <h4 className="font-bold text-xs text-slate-800 truncate">{st.name}</h4>
                                {st.tariff === TariffPlan.Biznes && (
                                  <span className="w-3.5 h-3.5 bg-amber-400 text-white rounded-full flex items-center justify-center text-[8px] font-bold" title="VIP do'kon">✓</span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{st.description}</p>
                            </div>
                          </div>

                          <span className="text-[10px] bg-teal-50 text-teal-700 font-bold px-2 py-0.5 rounded-full shrink-0">
                            {products.filter((p) => p.storeId === st.id).length} mahsulot
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Trending products column */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-extrabold text-slate-850 text-base tracking-tight">Ommabop mahsulotlar</h3>
                      <button onClick={() => setActiveSection("katalog")} className="text-xs font-bold text-teal-600 hover:underline">katalogga o'tish</button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="home-featured-products-grid">
                      {products.slice(0, 4).map((p) => {
                        const storeName = stores.find((s) => s.id === p.storeId)?.name || "Noma'lum do‘kon";
                        return (
                          <div
                            key={p.id}
                            className="bg-white/50 border border-white/50 rounded-2xl p-3 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition flex flex-col justify-between h-full"
                          >
                            <div>
                              <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-100">
                                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(p.id);
                                  }}
                                  className="absolute top-2 right-2 p-1.5 rounded-full bg-white/70 hover:bg-white/95 text-rose-500 shadow transition"
                                >
                                  <Heart className={`w-4 h-4 ${favorites.includes(p.id) ? "fill-rose-500" : ""}`} />
                                </button>
                              </div>
                              
                              <div className="mt-2.5">
                                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">{p.category}</span>
                                <h4 className="font-bold text-xs text-slate-800 line-clamp-1 mt-0.5">{p.name}</h4>
                                <p className="text-[10px] text-slate-405">Do‘kon: <span className="text-teal-600 font-semibold">{storeName}</span></p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100">
                              <span className="font-black text-xs text-slate-800 font-mono">
                                {p.price.toLocaleString()} so‘m
                              </span>
                              <button
                                onClick={() => viewProduct(p)}
                                className="bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-[10px] px-3 py-1.5 rounded-lg transition"
                              >
                                Batafsil
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* 2. KATALOG (CATALOG) */}
            {activeSection === "katalog" && (
              <div className="space-y-6">
                
                {/* Filters & Searching panel */}
                <div className="bg-white/60 p-5 rounded-3xl border border-white/50 backdrop-blur-xl shadow-md space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                    
                    {/* Search query input */}
                    <div className="relative flex-1">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Nomi, kodi yoki do'kon nomi bo'yicha qidirish..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full text-xs sm:text-sm bg-white/80 border border-slate-200/80 focus:border-teal-500 focus:outline-none rounded-2xl pl-10 pr-4 py-2.5 shadow-xs transition"
                        id="catalog-search-input"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery("")}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold"
                        >
                          &times;
                        </button>
                      )}
                    </div>

                    {/* Category quick dropdown */}
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-slate-500" />
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value as Category | "Barchasi")}
                        className="bg-white/80 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-700 focus:outline-none"
                      >
                        <option value="Barchasi">Barcha Kategoriyalar</option>
                        {Object.values(Category).map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>

                      {/* Store filter quick dropdown */}
                      <select
                        value={catalogStoreId}
                        onChange={(e) => setCatalogStoreId(e.target.value)}
                        className="bg-white/80 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-705 focus:outline-none"
                      >
                        <option value="Barchasi">Barcha Do'konlar</option>
                        {stores.map((s) => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Advanced price range */}
                  <div className="flex items-center gap-4 flex-wrap text-xs pt-2 border-t border-slate-150">
                    <span className="font-bold text-slate-500">Narx oralig'i:</span>
                    <input
                      type="number"
                      value={priceFloor}
                      onChange={(e) => setPriceFloor(Number(e.target.value))}
                      placeholder="Min"
                      className="w-24 bg-white border border-slate-200 px-2 py-1 rounded-lg font-mono focus:outline-none"
                    />
                    <span>-</span>
                    <input
                      type="number"
                      value={priceCeiling}
                      onChange={(e) => setPriceCeiling(Number(e.target.value))}
                      placeholder="Max"
                      className="w-28 bg-white border border-slate-200 px-2 py-1 rounded-lg font-mono focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        setPriceFloor(0);
                        setPriceCeiling(30000000);
                        setSelectedCategory("Barchasi");
                        setSearchQuery("");
                        setCatalogStoreId("Barchasi");
                      }}
                      className="text-teal-600 hover:text-teal-700 font-bold ml-auto"
                    >
                      Filtrlarni tozalash
                    </button>
                  </div>
                </div>

                {/* Catalog Listing */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">
                      Natijalar: {filteredProducts.length} ta mahsulot topildi
                    </span>
                  </div>

                  {filteredProducts.length === 0 ? (
                    <div className="bg-white/40 border border-dashed border-slate-200/80 rounded-3xl py-12 text-center">
                      <p className="text-sm font-bold text-slate-600">Mos mahsulotlar topilmadi</p>
                      <p className="text-xs text-slate-400 mt-1">Boshqa kalit so‘z yoki filtrlardan foydalanib ko‘ring!</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="catalog-products-listings">
                      {filteredProducts.map((p) => {
                        const storeName = stores.find((s) => s.id === p.storeId)?.name || "Noma'lum do‘kon";
                        return (
                          <div
                            key={p.id}
                            className="bg-white/50 border border-white/50 rounded-2xl p-3 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition flex flex-col justify-between h-full"
                          >
                            <div>
                              <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-100">
                                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(p.id);
                                  }}
                                  className="absolute top-2 right-2 p-1.5 rounded-full bg-white/75 hover:bg-white/95 text-rose-500 shadow transition"
                                >
                                  <Heart className={`w-4 h-4 ${favorites.includes(p.id) ? "fill-rose-500" : ""}`} />
                                </button>
                                {p.status === "Tugagan" && (
                                  <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center">
                                    <span className="text-[10px] font-black uppercase text-white tracking-widest bg-rose-600 px-2 py-0.5 rounded">Tugagan</span>
                                  </div>
                                )}
                              </div>
                              
                              <div className="mt-2.5">
                                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">{p.category}</span>
                                <h4 className="font-bold text-xs text-slate-800 line-clamp-1 mt-0.5">{p.name}</h4>
                                <p className="text-[10px] text-slate-405">Hamkor: <span className="text-teal-600 font-semibold">{storeName}</span></p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100">
                              <span className="font-black text-xs text-slate-800 font-mono">
                                {p.price.toLocaleString()} so‘m
                              </span>
                              <button
                                onClick={() => viewProduct(p)}
                                className="bg-teal-50 hover:bg-teal-100 text-teal-705 font-bold text-[10px] px-3 py-1.5 rounded-lg transition"
                              >
                                Batafsil
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* 3. KATEGORIYALAR (CATEGORIES SCREEN) */}
            {activeSection === "kategoriyalar" && (
              <div className="space-y-6">
                <div className="text-center max-w-lg mx-auto py-4">
                  <h3 className="font-black text-slate-800 text-xl tracking-tight">Kategoriyalar katalogi</h3>
                  <p className="text-xs text-slate-500 mt-1">Har bir yoʻnalish boʻyicha ishlab chiqaruvchi va sotuvchi doʻkonlar hamda ularning takliflari</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" id="categories-directory-list">
                  {Object.values(Category).map((cat) => {
                    const count = products.filter((p) => p.category === cat).length;
                    const sampleImg = products.find((p) => p.category === cat)?.image || "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=300&h=200";
                    return (
                      <div
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setActiveSection("katalog");
                        }}
                        className="bg-white/50 border border-white/50 hover:bg-white rounded-3xl p-4 shadow-xs hover:shadow-md cursor-pointer transition flex flex-col justify-between"
                      >
                        <div className="flex gap-3">
                          <img src={sampleImg} alt={cat} className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-100" />
                          <div>
                            <h4 className="font-bold text-xs sm:text-sm text-slate-800">{cat}</h4>
                            <p className="text-xs text-slate-400 mt-0.5">{count} ta mahsulot bor</p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-end text-xs font-bold text-teal-600 gap-1 pt-2 border-t border-slate-100/50">
                          <span>Mahsulotlarni ko'rish</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. DO'KONLAR (STORES DIRECTORY) */}
            {activeSection === "dokonlar" && (
              <div className="space-y-6">
                <div className="bg-white/60 p-5 rounded-3xl border border-white/50 backdrop-blur-xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="font-black text-slate-800 text-base">Biznes Vitrinalar Ro'yxati</h3>
                    <p className="text-xs text-slate-500">Platformada ro'yxatdan o'tgan rasmiy ishlab chiqaruvchilar va do'konlar</p>
                  </div>

                  <span className="text-xs bg-teal-50 text-teal-700 font-bold px-3 py-1.5 rounded-xl border border-teal-100">
                    Soni: {stores.length} ta do‘kon
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="stores-directory-grid">
                  {stores.map((st) => {
                    const stProducts = products.filter((p) => p.storeId === st.id);
                    return (
                      <div
                        key={st.id}
                        onClick={() => viewStore(st)}
                        className="bg-white/50 border border-white/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition cursor-pointer flex flex-col justify-between"
                      >
                        {/* Banner Image */}
                        <div className="relative h-28 bg-slate-100">
                          <img src={st.banner} alt={st.name} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-4 flex items-center gap-2">
                            {st.tariff === TariffPlan.Biznes && (
                              <span className="bg-amber-400 text-white font-extrabold text-[9px] uppercase px-2 py-0.5 rounded shadow">Biznes</span>
                            )}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div className="flex gap-4">
                            <img src={st.logo} alt={st.name} className="w-12 h-12 rounded-2xl object-cover ring-4 ring-white shrink-0 -translate-y-8 shadow" />
                            <div className="min-w-0">
                              <h4 className="font-extrabold text-sm text-slate-800 truncate">{st.name}</h4>
                              <p className="text-xs text-slate-400 mt-0.5 font-mono">rastoo.uz/store/{st.id}</p>
                            </div>
                          </div>

                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{st.description}</p>

                          {/* Stats footer in card */}
                          <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center">
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 block uppercase">Obunalar</span>
                              <span className="text-xs font-bold text-slate-700 font-mono">{st.subscribers}</span>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 block uppercase">Ko'rishlar</span>
                              <span className="text-xs font-bold text-slate-700 font-mono">{st.views}</span>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 block uppercase">Mahsulotlar</span>
                              <span className="text-xs font-bold text-teal-600 font-mono">{stProducts.length}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. SEVIMLILAR (FAVORITES) */}
            {activeSection === "sevimlilar" && (
              <div className="space-y-6">
                <div className="text-center max-w-lg mx-auto py-6">
                  <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-2">
                    <Heart className="w-6 h-6 fill-rose-500" />
                  </div>
                  <h3 className="font-black text-slate-800 text-lg tracking-tight">Siz tanlagan sevimlilar</h3>
                  <p className="text-xs text-slate-500">Keyinchalik xarid qilish uchun saqlab qo‘ygan mahsulotlaringiz mukammal to‘plami</p>
                </div>

                {favorites.length === 0 ? (
                  <div className="bg-white/40 border border-dashed border-slate-200/80 rounded-3xl py-12 text-center max-w-md mx-auto">
                    <p className="text-sm font-bold text-slate-600">Sevimlilar ro‘yxatingiz hozircha bo‘sh</p>
                    <p className="text-xs text-slate-405 mt-1">Sizga yoqqan mahsulotlardagi yurakcha tugmasini bossangiz, bu yerda aks etadi.</p>
                    <button
                      onClick={() => setActiveSection("katalog")}
                      className="mt-4 bg-teal-50 text-teal-700 hover:bg-teal-100 font-bold text-xs px-4 py-2 rounded-xl transition"
                    >
                      Katalogni ko'rish
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="favorites-products-grid">
                    {products
                      .filter((p) => favorites.includes(p.id))
                      .map((p) => {
                        const storeName = stores.find((s) => s.id === p.storeId)?.name || "Noma'lum do‘kon";
                        return (
                          <div
                            key={p.id}
                            className="bg-white/50 border border-white/50 rounded-2xl p-3 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition flex flex-col justify-between h-full"
                          >
                            <div>
                              <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-100">
                                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(p.id);
                                  }}
                                  className="absolute top-2 right-2 p-1.5 rounded-full bg-white/75 hover:bg-white/95 text-rose-500 shadow transition"
                                >
                                  <Heart className="w-4 h-4 fill-rose-500" />
                                </button>
                              </div>
                              
                              <div className="mt-2.5">
                                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">{p.category}</span>
                                <h4 className="font-bold text-xs text-slate-800 line-clamp-1 mt-0.5">{p.name}</h4>
                                <p className="text-[10px] text-slate-405">Do‘kon: <span className="text-teal-600 font-semibold">{storeName}</span></p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100">
                              <span className="font-black text-xs text-slate-800 font-mono">
                                {p.price.toLocaleString()} so‘m
                              </span>
                              <button
                                onClick={() => viewProduct(p)}
                                className="bg-teal-50 hover:bg-teal-100 text-teal-707 font-bold text-[10px] px-3 py-1.5 rounded-lg transition"
                              >
                                Batafsil
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            )}

            {/* 6. CHAT */}
            {activeSection === "chat" && (
              <div className="space-y-6">
                <div className="bg-white/60 p-5 rounded-3xl border border-white/50 backdrop-blur-xl shadow-md">
                  <h3 className="font-black text-slate-800 text-base">Sotuvchilar bilan savollar (Chatlar)</h3>
                  <p className="text-xs text-slate-500">Mijoz sifatida do'konlar bilan yozishgan barcha suhbatlaringiz arxivi</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
                  
                  {/* Chat sessions left list */}
                  <div className="bg-white/40 border border-white/50 rounded-3xl p-4 space-y-3 shadow-xs">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block px-1">Faol muloqotlar</span>
                    {chatSessions.length === 0 ? (
                      <p className="text-xs text-slate-400 p-4 text-center">Hali birorta ham muloqot boshlanmagan.</p>
                    ) : (
                      <div className="space-y-2">
                        {chatSessions.map((session) => {
                          const sStore = stores.find((s) => s.id === session.storeId);
                          if (!sStore) return null;
                          return (
                            <button
                              key={session.id}
                              onClick={() => {
                                viewStore(sStore);
                                setActiveChatStore(sStore);
                              }}
                              className={`w-full p-2.5 rounded-2xl flex items-center gap-3 text-left transition border ${
                                activeChatStore?.id === session.storeId
                                  ? "bg-teal-50 border-teal-200/50 text-teal-900"
                                  : "bg-white/55 border-transparent hover:bg-white text-slate-700"
                              }`}
                            >
                              <img src={sStore.logo} alt={sStore.name} className="w-9 h-9 rounded-full object-cover ring-1 ring-slate-100" />
                              <div className="min-w-0 flex-1">
                                <h4 className="font-bold text-xs truncate">{sStore.name}</h4>
                                <p className="text-[10px] text-slate-400 truncate mt-0.5">{session.lastMessage}</p>
                              </div>
                              {session.unreadCount > 0 && (
                                <span className="w-4 h-4 bg-teal-600 rounded-full text-[9px] font-bold text-white flex items-center justify-center shrink-0">
                                  {session.unreadCount}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Right Chat dialog window */}
                  <div className="md:col-span-2 flex justify-center">
                    {activeChatStore ? (
                      <ChatWindow
                        currentStore={activeChatStore}
                        relativeProduct={activeChatProduct || undefined}
                        onClose={() => {
                          setActiveChatStore(null);
                          setActiveChatProduct(null);
                        }}
                        messages={activeChatSessionMessages}
                        onAddMessage={addMessageToSession}
                      />
                    ) : (
                      <div className="bg-white/40 border border-white/50 rounded-3xl w-full p-8 text-center flex flex-col items-center justify-center space-y-3 min-h-[350px]">
                        <MessageSquare className="w-10 h-10 text-slate-400" />
                        <h4 className="font-bold text-sm text-slate-700">Muloqot tanlanmagan</h4>
                        <p className="text-xs text-slate-500 max-w-xs mx-auto">
                          Muloqotni boshlash yoki unga kirish uchun katalogdan birorta mahsulot sahifasini ochib, "Chat orqali yozishish" tugmasini bosing.
                        </p>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            )}

            {/* 7. PROFIL (STORE MANAGER HUB) */}
            {activeSection === "profil" && (
              <StoreOwnerHub
                stores={stores}
                products={products}
                activeStoreId={activeOwnerStoreId}
                onSelectStore={setActiveOwnerStoreId}
                onUpdateStore={handleUpdateStore}
                onAddStore={handleAddStore}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
                onUpgradeTariff={handleUpgradeStoreTariff}
                currentUserEmail="abdulxayavazxanov2012@gmail.com"
              />
            )}

            {/* 8. ADMIN PANEL */}
            {activeSection === "admin" && (
              <AdminPanel
                stores={stores}
                products={products}
                onDeleteStore={handleDeleteStore}
                onToggleStoreFeatured={handleToggleStoreFeatured}
                onVerifyProduct={() => {}}
                onDeleteProduct={handleDeleteProduct}
                onUpdateTariff={handleUpgradeStoreTariff}
                adCampaigns={adCampaigns}
                onAddAdCampaign={handleAddAdCampaign}
                onDeleteAdCampaign={handleDeleteAdCampaign}
              />
            )}

          </motion.div>
        </AnimatePresence>

      </main>

      {/* -------------------------------------------------------------
          TAP NAVIGATION CONTROLS BOTTOM FIXED MOBILE BAR
          ------------------------------------------------------------- */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/70 backdrop-blur-2xl border-t border-slate-150 py-2 shadow-lg" id="bottom-bar-nav">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-between gap-1 sm:gap-2">
          {[
            { id: "bosh", label: "Bosh sahifa", icon: Home },
            { id: "katalog", label: "Katalog", icon: Grid },
            { id: "kategoriyalar", label: "Kategoriyalar", icon: Layers },
            { id: "dokonlar", label: "Do‘konlar", icon: StoreIcon },
            { id: "sevimlilar", label: "Sevimlilar", icon: Heart },
            { id: "chat", label: "Chatlar", icon: MessageSquare },
            { id: "profil", label: "Sotuvchi", icon: User }
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id as any)}
                id={`nav-${item.id}-btn`}
                className={`flex-1 py-1.5 flex flex-col items-center justify-center transition gap-1 rounded-xl cursor-pointer ${
                  isActive
                    ? "bg-teal-500/10 text-teal-600 font-bold"
                    : "text-slate-550 hover:text-slate-800"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[9px] sm:text-[10px] tracking-wide font-semibold block">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* -------------------------------------------------------------
          OVERLAYS: PRODUCT DETAIL PAGE COMPONENT
          ------------------------------------------------------------- */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md p-4 flex items-center justify-center"
            id={`product-overlay-${selectedProduct.id}`}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white/95 rounded-3xl border border-white max-w-2xl w-full p-6 relative shadow-2xl space-y-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded-full transition shadow-xs"
                id="btn-close-product-overlay"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Images, Preview, Video block */}
                <div className="space-y-3">
                  <div className="relative rounded-2xl overflow-hidden aspect-square bg-slate-100 ring-1 ring-slate-100">
                    <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                    {selectedProduct.status === "Tugagan" && (
                      <span className="absolute bottom-3 left-3 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow">Tugagan</span>
                    )}
                  </div>

                  {selectedProduct.videoUrl && (
                    <div className="bg-red-50 p-2.5 rounded-xl border border-red-150 inline-flex items-center gap-2 text-xs text-red-800 w-full">
                      <Zap className="w-4 h-4 text-red-600 shrink-0" />
                      <span className="font-semibold">Mahsulot video taqdimoti mavjud!</span>
                      <a
                        href={selectedProduct.videoUrl}
                        target="_blank"
                        rel="referrer"
                        className="ml-auto underline font-bold"
                      >
                        Tomosha qilish
                      </a>
                    </div>
                  )}
                </div>

                {/* Text details content */}
                <div className="space-y-4 text-left">
                  <div>
                    <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {selectedProduct.category}
                    </span>
                    <h3 className="text-lg font-black text-slate-800 tracking-tight mt-1.5 leading-snug">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-xl font-extrabold text-teal-600 font-mono mt-1">
                      {selectedProduct.price.toLocaleString()} so‘m
                    </p>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed max-h-36 overflow-y-auto pr-1">
                    {selectedProduct.description}
                  </p>

                  <div className="border-t border-slate-100 pt-3 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-450 font-bold">Mahsulot Kodi:</span>
                      <span className="font-mono text-xs text-slate-700 bg-slate-100 px-2 py-0.5 rounded">{selectedProduct.code}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-450 font-bold">Do‘kon:</span>
                      <button
                        onClick={() => {
                          const st = stores.find((s) => s.id === selectedProduct.storeId);
                          if (st) viewStore(st);
                          setSelectedProduct(null);
                        }}
                        className="text-teal-600 font-bold underline"
                      >
                        {stores.find((s) => s.id === selectedProduct.storeId)?.name || selectedProduct.storeId}
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>👁 {selectedProduct.views} marta ko'rildi</span>
                      <span>❤️ {selectedProduct.likes} reaksiyalar</span>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => {
                        const st = stores.find((s) => s.id === selectedProduct.storeId);
                        if (st) {
                          // Setup chat session
                          setActiveChatStore(st);
                          setActiveChatProduct(selectedProduct);
                          setActiveSection("chat");
                          setSelectedProduct(null);
                        }
                      }}
                      className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Chatda so'rang</span>
                    </button>

                    <button
                      onClick={() => {
                        const sStore = stores.find((s) => s.id === selectedProduct.storeId);
                        if (sStore) {
                          alert(`Telefon raqami nusxalandi: ${sStore.phone}. Telefon ochilmoqda...`);
                          window.open(`tel:${sStore.phone}`);
                        }
                      }}
                      className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-705 rounded-xl transition"
                      title="Qong'iroq qilish"
                    >
                      <Phone className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        toggleFavorite(selectedProduct.id);
                      }}
                      className="p-3 bg-rose-50 hover:bg-rose-100 text-rose-500 rounded-xl transition"
                      title="Sevimlilarga qo'shish"
                    >
                      <Heart className={`w-4 h-4 ${favorites.includes(selectedProduct.id) ? "fill-rose-500" : ""}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Product specific QR Code segment */}
              <div className="bg-slate-50 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-xs text-slate-800">Ushbu mahsulotning shaxsiy QR Kodi</h4>
                  <p className="text-[10px] text-slate-500 max-w-sm mt-0.5">Xaridorlar ushbu kodni skaner qilganda mahsulot sahifasiga to‘g‘ridan-to‘g‘ri yetib keladilar.</p>
                </div>
                <div className="shrink-0 scale-75 sm:scale-90 origin-right">
                  <QRGenerator
                    url={`https://rastoo.uz/product/${selectedProduct.id}`}
                    title={selectedProduct.name}
                    subtitle={`Kodi: ${selectedProduct.code}`}
                    size={110}
                  />
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* -------------------------------------------------------------
          OVERLAYS: STORE DETAIL SHOWUP COMPONENT
          ------------------------------------------------------------- */}
      <AnimatePresence>
        {selectedStore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md p-4 flex items-center justify-center"
            id={`store-overlay-${selectedStore.id}`}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl border border-white max-w-3xl w-full overflow-hidden shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedStore(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition shadow-xs"
                id="btn-close-store-overlay"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Brand Banner */}
              <div className="relative h-44 bg-slate-100">
                <img src={selectedStore.banner} alt={selectedStore.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                
                {/* Brand Logo & Name overlay */}
                <div className="absolute bottom-4 left-6 flex items-end gap-4 text-white">
                  <img
                    src={selectedStore.logo}
                    alt={selectedStore.name}
                    className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white shadow shrink-0 pr-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="text-lg font-black tracking-tight">{selectedStore.name}</h3>
                      {selectedStore.tariff === TariffPlan.Biznes && (
                        <span className="bg-amber-400 text-white text-[8px] font-bold px-1.5 py-0.2 rounded uppercase">Biznes</span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-300 font-mono">rastoo.uz/store/{selectedStore.id}</p>
                  </div>
                </div>
              </div>

              {/* Store contents & information */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                
                {/* left contact details */}
                <div className="md:col-span-1 space-y-4 border-r border-slate-100 pr-0 md:pr-4">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tavsif (Do'kon haqida)</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{selectedStore.description}</p>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                      <span className="truncate">{selectedStore.address}</span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>{selectedStore.workHours}</span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone className="w-4 h-4 text-teal-600 shrink-0" />
                      <a href={`tel:${selectedStore.phone}`} className="font-mono hover:underline">{selectedStore.phone}</a>
                    </div>
                  </div>

                  {/* Social shortcuts */}
                  <div className="flex gap-2.5">
                    <a
                      href={selectedStore.telegram}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 px-3 text-center bg-sky-50 text-sky-700 hover:bg-sky-100 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
                    >
                      <span>Telegram</span>
                    </a>
                    <a
                      href={selectedStore.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 px-3 text-center bg-pink-50 text-pink-700 hover:bg-pink-100 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
                    >
                      <span>Instagram</span>
                    </a>
                  </div>

                  <button
                    onClick={() => toggleSubscription(selectedStore.id)}
                    className={`w-full py-2.5 text-center font-bold text-xs rounded-xl transition ${
                      subscribedStores.includes(selectedStore.id)
                        ? "bg-slate-100 text-slate-600"
                        : "bg-teal-600 hover:bg-teal-700 text-white shadow-sm"
                    }`}
                  >
                    {subscribedStores.includes(selectedStore.id) ? "Kuzatish to'xtatish" : "Do'konga obuna bo'lish"}
                  </button>
                </div>

                {/* Right products & QR segments */}
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-xs text-slate-800 uppercase tracking-wider">
                      Vitrinadagi mahsulotlar ({products.filter((p) => p.storeId === selectedStore.id).length})
                    </h4>
                  </div>

                  {/* List items */}
                  <div className="grid grid-cols-2 gap-3 max-h-56 overflow-y-auto pr-1">
                    {products
                      .filter((p) => p.storeId === selectedStore.id)
                      .map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            viewProduct(p);
                            setSelectedStore(null);
                          }}
                          className="bg-slate-50 hover:bg-slate-100/80 p-2.5 rounded-xl border border-slate-150/40 flex gap-2 cursor-pointer transition"
                        >
                          <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover ring-1 ring-slate-100 shrink-0" />
                          <div className="min-w-0">
                            <h5 className="font-bold text-[11px] text-slate-805 truncate">{p.name}</h5>
                            <p className="text-[10px] font-bold text-teal-600 mt-0.5">{p.price.toLocaleString()} s.</p>
                          </div>
                        </div>
                      ))}
                    {products.filter((p) => p.storeId === selectedStore.id).length === 0 && (
                      <p className="text-xs text-slate-400 col-span-2 text-center py-4">Sotuvchi hali mahsulot joylashtirmagan.</p>
                    )}
                  </div>

                  {/* QR Generator segments block */}
                  <div className="bg-slate-50 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                    <div className="text-center sm:text-left">
                      <h5 className="font-bold text-xs text-slate-800">Do‘konning shaxsiy QR Kodi</h5>
                      <p className="text-[10px] text-slate-500 mt-0.5">Xaridor havolani skaner qilganda vitrinani ko'ra oladi.</p>
                    </div>
                    <div className="shrink-0 scale-75 origin-right">
                      <QRGenerator
                        url={`https://rastoo.uz/store/${selectedStore.id}`}
                        title={selectedStore.name}
                        subtitle="Vitrina QR KODI"
                        size={100}
                      />
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
