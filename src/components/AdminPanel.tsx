/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Store, Product, Category, TariffPlan, AdCampaign } from "../types";
import {
  Users,
  Grid,
  TrendingUp,
  FileSpreadsheet,
  Megaphone,
  CheckCircle,
  Briefcase,
  Layers,
  XCircle,
  Clock,
  ShieldAlert,
  Sliders,
  DollarSign,
  Plus,
  Trash2,
  Edit2,
  ThumbsUp,
  Sparkles
} from "lucide-react";

interface AdminPanelProps {
  stores: Store[];
  products: Product[];
  onDeleteStore: (id: string) => void;
  onToggleStoreFeatured: (id: string) => void;
  onVerifyProduct: (id: string) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateTariff: (storeId: string, plan: TariffPlan) => void;
  adCampaigns: AdCampaign[];
  onAddAdCampaign: (campaign: AdCampaign) => void;
  onDeleteAdCampaign: (id: string) => void;
}

export default function AdminPanel({
  stores,
  products,
  onDeleteStore,
  onToggleStoreFeatured,
  onVerifyProduct,
  onDeleteProduct,
  onUpdateTariff,
  adCampaigns,
  onAddAdCampaign,
  onDeleteAdCampaign
}: AdminPanelProps) {
  const [adminTab, setAdminTab] = useState<"stores" | "products" | "ads" | "stats">("stores");

  // New Ad Campaign state
  const [adTitle, setAdTitle] = useState("");
  const [adImage, setAdImage] = useState("");
  const [adLink, setAdLink] = useState("");

  const totalRegisteredUsers = 54; // Mock count
  const pendingModerationsCount = products.length > 2 ? 1 : 0; // Simulated pending queue

  // Calculate simulated Platform Monetized Earnings
  const activePremiumCount = stores.filter((s) => s.tariff === TariffPlan.Premium).length;
  const activeBiznesCount = stores.filter((s) => s.tariff === TariffPlan.Biznes).length;
  const estimatedRevenue = (activePremiumCount * 199000) + (activeBiznesCount * 399000);

  const handleAddCampaignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adTitle.trim() || !adImage.trim()) return;

    const newAd: AdCampaign = {
      id: "AD-" + Math.floor(Math.random() * 1000),
      title: adTitle,
      imageUrl: adImage,
      link: adLink || "#",
      clicks: 0,
      status: "Active"
    };

    onAddAdCampaign(newAd);
    alert("Yangi reklama banneri muvaffaqiyatli katalogga joynashtirildi!");
    setAdTitle("");
    setAdImage("");
    setAdLink("");
  };

  return (
    <div className="space-y-6">
      {/* Top Banner indicating Admin Context */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 rounded-3xl border border-slate-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-500/20 text-red-500 rounded-2xl border border-red-500/30">
            <Sliders className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight">RASTOO Platformasi Boshqaruv Markazi (Admin Panel)</h2>
            <p className="text-xs text-slate-400">Moderatsiya, moliyaviy hisobotlar va tizim foydalanuvchilarini monitoring qilish tizimi</p>
          </div>
        </div>

        <div className="bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700/40 text-center sm:text-right">
          <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-widest">Platforma Holati</span>
          <span className="text-xs font-semibold text-emerald-400 flex items-center justify-center sm:justify-end gap-1 mt-0.5">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            Barcha tizimlar faol (Normal)
          </span>
        </div>
      </div>

      {/* Admin stats dashboard line */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/40 p-4 rounded-2xl border border-white/50 text-center shadow-sm">
          <Users className="w-5 h-5 mx-auto text-slate-400 mb-1" />
          <span className="text-xs font-semibold text-slate-500">Foydalanuvchilar</span>
          <p className="text-xl font-extrabold text-slate-800 mt-0.5">{totalRegisteredUsers}</p>
        </div>

        <div className="bg-white/40 p-4 rounded-2xl border border-white/50 text-center shadow-sm">
          <Briefcase className="w-5 h-5 mx-auto text-slate-400 mb-1" />
          <span className="text-xs font-semibold text-slate-500">Faol Do‘konlar</span>
          <p className="text-xl font-extrabold text-slate-800 mt-0.5">{stores.length}</p>
        </div>

        <div className="bg-white/40 p-4 rounded-2xl border border-white/50 text-center shadow-sm">
          <Grid className="w-5 h-5 mx-auto text-slate-400 mb-1" />
          <span className="text-xs font-semibold text-slate-500">Tizimda Mahsulotlar</span>
          <p className="text-xl font-extrabold text-slate-800 mt-0.5">{products.length}</p>
        </div>

        <div className="bg-white/40 p-4 rounded-2xl border border-white/50 text-center shadow-sm">
          <DollarSign className="w-5 h-5 mx-auto text-teal-600 mb-1 animate-bounce" />
          <span className="text-xs font-semibold text-slate-500">Oylik daromad (est.)</span>
          <p className="text-xl font-extrabold text-teal-700 mt-0.5">{estimatedRevenue.toLocaleString()} so‘m</p>
        </div>
      </div>

      {/* Admin Inner tabs */}
      <div className="flex border-b border-slate-200/40 pb-px gap-2 overflow-x-auto">
        {[
          { id: "stores", label: "Do‘konlar Haqida", icon: Briefcase },
          { id: "products", label: "Katalog Moderatsiyasi", icon: CheckCircle },
          { id: "ads", label: "Reklama Kampaniyalari", icon: Megaphone }
        ].map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setAdminTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition-all border-b-2 ${
                adminTab === tab.id
                  ? "border-teal-500 text-teal-700"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <IconComponent className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. STORES MANAGER */}
      {adminTab === "stores" && (
        <div className="bg-white/60 p-5 rounded-3xl border border-white/40 shadow-md space-y-4">
          <h3 className="font-bold text-slate-800 text-sm">Platformaga ulangan do‘konlarni boshqarish</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100/50 border-b border-slate-200 text-slate-500 font-bold">
                  <th className="py-2.5 px-4 rounded-l-xl">Do‘kon logosi & Nomi</th>
                  <th className="py-2.5 px-3">Tarif Rejasi</th>
                  <th className="py-2.5 px-3">Ko'rishlar</th>
                  <th className="py-2.5 px-3">Subscribers</th>
                  <th className="py-2.5 px-3">Katalog havolasi</th>
                  <th className="py-2.5 px-4 rounded-r-xl text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stores.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/50 transition">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={s.logo} alt={s.name} className="w-8 h-8 rounded-lg object-cover" />
                        <div>
                          <p className="font-bold text-slate-800 flex items-center gap-1">
                            {s.name}
                            {s.featured && <span className="bg-amber-100 text-amber-800 font-bold text-[9px] px-1.5 py-0.2 rounded" title="Tanlangan Biznes">Top</span>}
                          </p>
                          <span className="text-[10px] text-slate-400 font-mono">ID: {s.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <select
                        value={s.tariff}
                        onChange={(e) => {
                          onUpdateTariff(s.id, e.target.value as TariffPlan);
                          alert(`${s.name} do'kon tarifi ${e.target.value} holatiga tahrirlandi!`);
                        }}
                        className="bg-white text-xs border border-slate-200 focus:outline-none rounded-md px-1.5 py-1 font-semibold text-slate-700"
                      >
                        <option value={TariffPlan.Bepul}>{TariffPlan.Bepul}</option>
                        <option value={TariffPlan.Premium}>{TariffPlan.Premium}</option>
                        <option value={TariffPlan.Biznes}>{TariffPlan.Biznes}</option>
                      </select>
                    </td>
                    <td className="py-3 px-3 font-semibold font-mono text-slate-600">{s.views.toLocaleString()}</td>
                    <td className="py-3 px-3 font-semibold font-mono text-slate-600">{s.subscribers.toLocaleString()}</td>
                    <td className="py-3 px-3">
                      <span className="text-teal-600 bg-teal-50 px-2 py-0.5 rounded font-mono text-[10px]">/{s.id}</span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            onToggleStoreFeatured(s.id);
                            alert("Tavsiya etilganlik statusi o'zgartirildi!");
                          }}
                          className={`px-2 py-1 rounded text-[10px] font-bold ${
                            s.featured ? "bg-amber-100 text-amber-800 hover:bg-amber-200" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          }`}
                        >
                          {s.featured ? "Top statusini o'chirish" : "Top qilish"}
                        </button>
                        <button
                          onClick={() => {
                            if (confirm("Ushbu do'kon va barcha tegishli katalog mahsulotlarini barchasini o'chirib yuborasizmi?")) {
                              onDeleteStore(s.id);
                              alert("Do'kon butunlay o'chirib tashlandi.");
                            }
                          }}
                          className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded transition"
                          title="Do'konni tizimdan o'chirish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. PRODUCTS MODERATION */}
      {adminTab === "products" && (
        <div className="bg-white/60 p-5 rounded-3xl border border-white/40 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm">Do‘konlar tomonidan katalogga qo‘yilgan mahsulotlar</h3>
            <span className="text-xs bg-teal-50 border border-teal-200 text-teal-800 px-2.5 py-0.5 rounded-full font-bold">Avtomatik xavfsiz holatda</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((p) => {
              const belongsTo = stores.find((s) => s.id === p.storeId)?.name || p.storeId;
              return (
                <div key={p.id} className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex gap-3.5">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover ring-1 ring-slate-100 shrink-0" />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-[9px] font-bold text-slate-400 truncate uppercase mt-0.5 font-sans">Kredit beruvchi: {belongsTo}</span>
                        <span className="text-[9px] bg-emerald-50 text-emerald-800 px-1.5 py-0.2 rounded font-mono">Tasdiqlangan</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-800 truncate mt-1">{p.name}</h4>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{p.price.toLocaleString()} so‘m</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 mt-2">
                      <span className="text-[10px] text-slate-500 font-mono">Kod: {p.code}</span>
                      <button
                        onClick={() => {
                          if (confirm("Mahsulotni butun katalogdan o'chirib yuborasizmi?")) {
                            onDeleteProduct(p.id);
                            alert("Mahsulot tizimdan o'chirildi.");
                          }
                        }}
                        className="text-[10px] flex items-center gap-1 text-rose-600 font-bold hover:bg-rose-50 px-2 py-1 rounded transition"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Katalogdan olib tashlash</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. ADS CAMPAIGNS */}
      {adminTab === "ads" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create promo campaign banner */}
          <div className="lg:col-span-1 bg-white/50 p-5 rounded-3xl border border-white/40 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1">
              <Megaphone className="w-4 h-4 text-teal-600" />
              <span>Yangi Reklama Banneri Qo‘shish</span>
            </h3>
            <p className="text-xs text-slate-500">Katalog bosh sahifasida aylanadigan premium visual bannerlar.</p>

            <form onSubmit={handleAddCampaignSubmit} className="space-y-3 pt-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Reklama Sarlavhasi / Brand *</label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Elegant mebel to'plamlarida yozgi 30% chegirma"
                  value={adTitle}
                  onChange={(e) => setAdTitle(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Rasm Havolasi (URL) *</label>
                <input
                  type="text"
                  required
                  placeholder="Hajmi: 1200x400 tavsiya etiladi"
                  value={adImage}
                  onChange={(e) => setAdImage(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3 py-2 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Havola qilinadigan do'kon / sahifa</label>
                <input
                  type="text"
                  placeholder="Masalan: /store/dam-furniture"
                  value={adLink}
                  onChange={(e) => setAdLink(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3 py-2 font-mono"
                />
              </div>

              <button
                type="submit"
                className="mt-3 w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs py-2 px-4 rounded-xl shadow-md transition"
              >
                Katalogga faollashtirish
              </button>
            </form>
          </div>

          {/* Active Campaigns list */}
          <div className="lg:col-span-2 bg-white/50 p-5 rounded-3xl border border-white/40 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Faol reklama kampaniyalari va bannerlar</h3>

            {adCampaigns.length === 0 ? (
              <p className="text-xs text-slate-400">Reklamalar banneri mavjud emas.</p>
            ) : (
              <div className="space-y-3">
                {adCampaigns.map((ad) => (
                  <div key={ad.id} className="bg-white/80 p-3 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 shadow-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={ad.imageUrl} alt={ad.title} className="w-16 h-10 object-cover rounded-lg ring-1 ring-slate-100" />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-800 truncate">{ad.title}</h4>
                        <p className="text-[10px] text-teal-600 font-medium font-mono">Havola: {ad.link}</p>
                        <span className="text-[10px] bg-slate-100 px-1.5 py-0.2 rounded font-mono text-slate-500 mt-1 inline-block">Clicks: {ad.clicks}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onDeleteAdCampaign(ad.id);
                        alert("Reklama banneri o‘chirildi.");
                      }}
                      className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded transition shrink-0"
                      title="Kampaniyani to'xtatish"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
