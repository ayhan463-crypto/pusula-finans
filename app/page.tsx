
"use client";

import { useState } from "react";

const menu = [
  { id: "overview", label: "Genel Bakış", icon: "◈" },
  { id: "income", label: "Gelir - Gider", icon: "↗" },
  { id: "assets", label: "Varlıklarım", icon: "◆" },
  { id: "cards", label: "Kredi Kartlarım", icon: "▤" },
  { id: "reminders", label: "Hatırlatmalar", icon: "◷" },
  { id: "settings", label: "Ayarlar", icon: "⚙" },
];

export default function Home() {
  const [active, setActive] = useState("overview");

  const activeLabel = menu.find((item) => item.id === active)?.label;

  return (
    <main className="min-h-screen bg-[#0b0b0d] text-[#f4f0e8] md:flex">
      <aside className="border-b border-white/10 bg-[#111114] p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="mb-8">
          <div className="text-2xl font-semibold tracking-[0.22em] text-[#d8bd83]">
            PUSULA
          </div>
          <div className="mt-1 text-[10px] tracking-[0.35em] text-gray-500">
            FİNANS YÖNETİMİ
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-2 md:block md:space-y-2">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                active === item.id
                  ? "bg-[#d8bd83] text-[#171512]"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-10 hidden rounded-xl border border-[#d8bd83]/20 p-4 md:block">
          <div className="text-xs text-gray-500">KİŞİSEL HESAP</div>
          <div className="mt-2 text-sm text-[#d8bd83]">Güvenli alan</div>
          <div className="mt-1 text-xs text-gray-500">
            Verileriniz size özeldir.
          </div>
        </div>
      </aside>

      <section className="min-w-0 flex-1 p-5 md:p-10">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500">Kişisel finans paneli</p>
            <h1 className="mt-1 text-2xl font-semibold md:text-3xl">
              {activeLabel}
            </h1>
          </div>
          <div className="rounded-full border border-[#d8bd83]/30 px-4 py-2 text-xs text-[#d8bd83]">
            ● Kişisel kullanım
          </div>
        </header>

        {active === "overview" ? (
          <>
            <div className="mb-7">
              <p className="mb-2 text-sm text-gray-500">Hoş geldin</p>
              <h2 className="text-xl font-medium">
                Finansal durumun tek merkezde.
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Kendi kayıtlarını gir, paranı ve ödeme tarihlerini takip et.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                ["TOPLAM VARLIKLAR", "₺ 0,00", "Altın, nakit ve diğer varlıklar"],
                ["AYLIK GELİR", "₺ 0,00", "Bu ay kaydedilen gelir"],
                ["AYLIK GİDER", "₺ 0,00", "Bu ay kaydedilen harcama"],
              ].map(([title, value, description]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-[#141417] p-6"
                >
                  <p className="text-xs tracking-wider text-gray-500">{title}</p>
                  <p className="mt-4 text-2xl font-semibold text-[#d8bd83]">
                    {value}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">{description}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#141417] p-6">
                <h3 className="font-medium">Yaklaşan ödemeler</h3>
                <p className="mt-3 text-sm text-gray-500">
                  Henüz ödeme kaydı bulunmuyor.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#141417] p-6">
                <h3 className="font-medium">Son işlemler</h3>
                <p className="mt-3 text-sm text-gray-500">
                  Henüz işlem kaydı bulunmuyor.
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#141417] p-8">
            <h2 className="text-lg font-medium">{activeLabel}</h2>
            <p className="mt-3 text-sm text-gray-500">
              Bu bölüm henüz hazırlanmadı. Sonraki aşamada çalışır hale
              getireceğiz.
            </p>
          </div>
        )}

        <footer className="mt-12 border-t border-white/10 pt-5 text-xs text-gray-600">
          PUSULA FİNANS · Kişisel finans kontrol merkezi
        </footer>
      </section>
    </main>
  );
}
