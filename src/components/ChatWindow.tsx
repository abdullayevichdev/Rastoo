/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Send, CheckCheck, Smile, Store as StoreIcon, Phone, FileText } from "lucide-react";
import { Message, Store, Product } from "../types";

interface ChatWindowProps {
  currentStore: Store;
  relativeProduct?: Product;
  onClose?: () => void;
  onAddMessage: (storeId: string, message: Message) => void;
  messages: Message[];
}

export default function ChatWindow({
  currentStore,
  relativeProduct,
  onClose,
  onAddMessage,
  messages
}: ChatWindowProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle first automatic trigger if relativeProduct is provided and no messages exist yet
  useEffect(() => {
    if (relativeProduct && messages.length === 0) {
      // Seed initial inquiry
      const welcomeMsg: Message = {
        id: `m-init-${Date.now()}`,
        sender: "buyer",
        receiverId: currentStore.id,
        text: `Assalomu alaykum, ${currentStore.name}! Menga "${relativeProduct.name}" (Kodi: ${relativeProduct.code}) mahsuloti juda maqbul keldi. Ushbu mahsulot haqida batafsil ma'lumot bera olasizmi?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        productId: relativeProduct.id
      };
      onAddMessage(currentStore.id, welcomeMsg);

      // Program a friendly automatic reply
      triggerStoreReply(welcomeMsg.text, 2500);
    }
  }, [relativeProduct]);

  const triggerStoreReply = (buyerText: string, delayMs = 2000) => {
    setTimeout(() => {
      let responseText = `Assalomu alaykum! RASTOO orqali bog‘langaningiz uchun tashakkur! `;
      
      const lower = buyerText.toLowerCase();
      if (lower.includes("divan") || lower.includes("mebel")) {
        responseText += `Ha, ushbu premium mebel to‘plamimiz hozirda ayni tayyor holatda vitrinamizda bor. O‘rnatish va yetkazib berish butun Toshkent bo'ylab bepul! Sifatiga 5 yil kafolat beramiz.`;
      } else if (lower.includes("noutbuk") || lower.includes("smart") || lower.includes("muzlatgich")) {
        responseText += `Ushbu texnika mahsulotimiz kafolatlangan va do‘konimizda original qadoqda turibdi. Kelib sinab ko‘rishingiz mumkin, shuningdek Muddatli to‘lov (Rastrochka) imkoniyatlari ham bor!`;
      } else if (lower.includes("bonsay") || lower.includes("dekor") || lower.includes("gul")) {
        responseText += `Tabiiy o‘simliklarimiz va dekor panellarimiz juda talabgirligi sababli cheklangan miqdorda qolgan. Buyurtma bersangiz, professional floristimiz siz uchun maxsus qadoqlab beradi!`;
      } else if (lower.includes("poyabzal") || lower.includes("oxford") || lower.includes("krasovka")) {
        responseText += `Poyabzal o'lchamlari bo'yicha hamma razmerlari (39 dan 44 gacha) hozir omborimizda mavjud. Sifati 100% tabiiy teri, kiyib ko'rib keyin to'lov qilishingiz mumkin!`;
      } else {
        responseText += `Biz sizning so‘rovingizni qabul qildik. Menejerimiz tez orada telefoningizga qo‘ng‘iroq qilib, batafsil ma‘lumot beradi yoki shu yerda savollaringizga to‘liq javob beradi!`;
      }

      const storeResponse: Message = {
        id: `m-reply-${Date.now()}`,
        sender: "store",
        receiverId: "buyer",
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      onAddMessage(currentStore.id, storeResponse);
    }, delayMs);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: Message = {
      id: `m-user-${Date.now()}`,
      sender: "buyer",
      receiverId: currentStore.id,
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onAddMessage(currentStore.id, newMsg);
    const sentText = inputText;
    setInputText("");

    // Simulate smart merchant response
    triggerStoreReply(sentText, 2000);
  };

  return (
    <div className="flex flex-col h-[500px] w-full max-w-md bg-white/70 backdrop-blur-xl border border-white/50 rounded-2xl overflow-hidden shadow-xl" id="chat-window-container">
      {/* Target Store Header */}
      <div className="bg-gradient-to-r from-teal-600/90 to-cyan-600/90 py-3.5 px-4 text-white flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <img
            src={currentStore.logo}
            alt={currentStore.name}
            className="w-10 h-10 rounded-full border-2 border-white/50 object-cover shadow-sm"
          />
          <div>
            <h4 className="font-semibold text-sm tracking-tight">{currentStore.name}</h4>
            <span className="text-[11px] bg-emerald-500 text-white font-medium px-2 py-0.5 rounded-full inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              Onlayn
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${currentStore.phone}`}
            id="chat-phone-btn"
            className="p-1 px-1.5 hover:bg-white/20 rounded transition text-white"
            title="Qo'ng'iroq qilish"
          >
            <Phone className="w-4 h-4" />
          </a>
          {onClose && (
            <button
              onClick={onClose}
              id="chat-close-btn"
              className="text-white/80 hover:text-white font-bold text-lg px-2 hover:bg-white/10 rounded transition"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Info Badge for Relative Product */}
      {relativeProduct && (
        <div className="bg-teal-50/80 border-b border-teal-100/50 py-2 px-3.5 flex items-center gap-2 text-xs">
          <FileText className="w-3.5 h-3.5 text-teal-600 shrink-0" />
          <span className="text-slate-600 font-medium truncate">
            Mahsulot: <span className="text-teal-700">{relativeProduct.name}</span> ({relativeProduct.price.toLocaleString()} so‘m)
          </span>
        </div>
      )}

      {/* Message Feed Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/40" id="chat-message-feed">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <div className="p-3 bg-teal-50 rounded-full text-teal-600 mb-2">
              <MessageSquare className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-slate-700">Suhbatni boshlang</p>
            <p className="text-xs text-slate-500 mt-1 max-w-[200px]">
              Do‘kon vakiliga mahsulot haqida birinchi xabarni yozing.
            </p>
          </div>
        ) : (
          messages.map((m) => {
            const isBuyer = m.sender === "buyer";
            return (
              <div
                key={m.id}
                className={`flex flex-col ${isBuyer ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm shadow-sm ${
                    isBuyer
                      ? "bg-teal-600 text-white rounded-br-none"
                      : "bg-white/90 text-slate-800 border border-slate-100 rounded-bl-none"
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                </div>
                <div className="flex items-center gap-1.5 mt-1 px-1 text-[10px] text-slate-400 font-medium">
                  <span>{m.timestamp}</span>
                  {isBuyer && <CheckCheck className="w-3.5 h-3.5 text-teal-500" />}
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form Area */}
      <form onSubmit={handleSend} className="p-3 bg-white/80 border-t border-slate-100 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setInputText(prev => prev + "😊")}
          className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition"
          title="Smaylik"
        >
          <Smile className="w-5 h-5" />
        </button>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Xabarni yozing..."
          className="flex-1 text-sm bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl px-3.5 py-2"
          id="chat-text-input"
        />
        <button
          type="submit"
          id="chat-send-submit-btn"
          className="p-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow transition shrink-0"
          title="Yuborish"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
