
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    window.location.href = "/";
  }

  return (
    <main className="min-h-screen bg-[#090909] flex items-center justify-center p-6">
      <div className="w-full max-w-md border border-[#b99a5b]/30 bg-[#111111] rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="text-4xl font-bold tracking-[0.25em] text-[#d4b875]">
            PUSULA
          </div>
          <p className="text-gray-400 mt-2 text-sm">
            Kişisel Finans Yönetim Sistemi
          </p>
        </div>

        <h1 className="text-white text-2xl font-semibold mb-2">
          Hoş geldin
        </h1>
        <p className="text-gray-400 text-sm mb-7">
          Hesabına giriş yaparak devam et.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              E-posta
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-posta adresin"
              className="w-full rounded-lg bg-[#1b1b1b] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#d4b875]"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Şifre
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Şifren"
              className="w-full rounded-lg bg-[#1b1b1b] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#d4b875]"
            />
          </div>

          {message && (
            <p className="text-red-400 text-sm">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#d4b875] hover:bg-[#e2ca91] text-black font-semibold py-3 transition disabled:opacity-50"
          >
            {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-500 mt-8">
          PUSULA Finans · Güvenli kişisel finans yönetimi
        </p>
      </div>
    </main>
  );
}
