"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ShieldCheck, Truck, Award, HeartPulse, MessageCircle, Lock,
  ShoppingCart, Search, Star, X, Plus, Minus, Trash2, Check,
  ChevronDown, Menu, Globe, Phone, Mail, MapPin, Clock,
  BadgeCheck, Sparkles, ArrowRight, ArrowUpRight, Package,
  CreditCard, Banknote, Wallet, ChevronRight, Fish, Waves,
  Quote, Send, CheckCircle2, Loader2, Eye, Ruler, Calendar,
  Scale, MapPinned, Trophy, Leaf, Timer, Headset,
} from "lucide-react";
import { formatIDR, formatUSD, type Koi, type Lang } from "@/lib/catalog";
import { t } from "@/lib/translations";

interface CartItem {
  koi: Koi;
  qty: number;
}

const HERO_IMG =
  "https://images.pexels.com/photos/28930013/pexels-photo-28930013.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const BENEFIT_IMG =
  "https://images.pexels.com/photos/15024352/pexels-photo-15024352.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const CTA_IMG =
  "https://images.pexels.com/photos/9580802/pexels-photo-9580802.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

const TESTIMONIALS = [
  {
    name: "Budi Santoso",
    loc: "Jakarta, Indonesia",
    text: "Kohaku-nya luar biasa — pola Hi sangat tegas dan koi datang sangat sehat. Video sebelum kirim membuat saya tenang. Sudah repeat order 3 kali!",
    koi: "Kohaku Premium 'Hinode'",
    initials: "BS",
    color: "bg-[#FF5A2D]",
  },
  {
    name: "Sarah Lim",
    loc: "Singapore",
    text: "I ordered an Ogon from overseas and was nervous about shipping. It arrived alive, active, and even better than the photos. Truly world-class service.",
    koi: "Ogon Emas Metalik 'Kinryu'",
    initials: "SL",
    color: "bg-[#0E9F8A]",
  },
  {
    name: "Hendra Wijaya",
    loc: "Surabaya, Indonesia",
    text: "Chagoi raksasa 55 cm datang dalam kondisi prima. Tim GKA bantu konsultasi setup kolam sampai sekarang. Recommended untuk pemula maupun kolektor.",
    koi: "Chagoi Raksasa 'Taisho'",
    initials: "HW",
    color: "bg-[#071422]",
  },
  {
    name: "Ahmad Zaki",
    loc: "Kuala Lumpur, Malaysia",
    text: "Sertifikat lineage jelas, karantina rapi, dan pengiriman internasional mulus. Matsuba saya kini juara 2 di kontes lokal. Terima kasih GKA!",
    koi: "Matsuba Sisik Pinus 'Matsu'",
    initials: "AZ",
    color: "bg-[#F5B544]",
  },
  {
    name: "Yuki Tanaka",
    loc: "Osaka, Japan",
    text: "As a Japanese collector, I am picky about quality. GKA's Sanke exceeded my expectations — skin quality and sumi pattern are outstanding.",
    koi: "Sanke Tiga Warna 'Ryujin'",
    initials: "YT",
    color: "bg-[#7C3AED]",
  },
  {
    name: "Maria Chen",
    loc: "Sydney, Australia",
    text: "The 14-day guarantee gave me total peace of mind. My Karashi arrived healthy and is now the friendliest fish in our garden pond. Beautiful experience!",
    koi: "Karashi Kuning 'Kiiro'",
    initials: "MC",
    color: "bg-[#0EA5E9]",
  },
];

const PRESS = [
  "Koi Indonesia Magazine", "AquaWorld Asia", "Pond & Garden Journal",
  "Jakarta Koi Community", "Global Aquatics Review", "Nishikigoi International",
  "Tropical Fish Keeper", "Asian Pond Society",
];

export default function Landing({ initialProducts }: { initialProducts: Koi[] }) {
  const [lang, setLang] = useState<Lang>("id");
  const [products, setProducts] = useState<Koi[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [variety, setVariety] = useState("Semua");
  const [sort, setSort] = useState("featured");
  const [priceBand, setPriceBand] = useState<string>("all"); // all | starter | collector | champion
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [detail, setDetail] = useState<Koi | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [trackOpen, setTrackOpen] = useState(false);
  const [trackCode, setTrackCode] = useState("");
  const [trackResult, setTrackResult] = useState<string | null>(null);
  const [trackLoading, setTrackLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Checkout form
  const [form, setForm] = useState({
    customerName: "", phone: "", email: "", address: "", city: "",
    shippingMethod: "Jabodetabek", paymentMethod: "Transfer Bank",
  });
  const [placing, setPlacing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<{ code: string; total: number } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load live products
  useEffect(() => {
    let alive = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/koi");
        const data = await res.json();
        if (alive && data.products?.length) setProducts(data.products);
      } catch { /* keep initial */ }
      if (alive) setLoading(false);
    }
    load();
    return () => { alive = false; };
  }, []);

  // Cart persistence
  useEffect(() => {
    try {
      const raw = localStorage.getItem("gka-cart");
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try { localStorage.setItem("gka-cart", JSON.stringify(cart)); } catch { /* ignore */ }
  }, [cart]);

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [products]);

  // Navbar scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc to close overlays
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setCartOpen(false); setCheckoutOpen(false); setDetail(null); setTrackOpen(false); setMobileMenu(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Body scroll lock when overlay open
  useEffect(() => {
    const locked = cartOpen || checkoutOpen || detail !== null || trackOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen, checkoutOpen, detail, trackOpen]);

  const varieties = useMemo(() => ["Semua", ...Array.from(new Set(products.map((p) => p.variety)))], [products]);

  const filtered = useMemo(() => {
    let rows = [...products];
    if (variety !== "Semua") rows = rows.filter((r) => r.variety === variety);
    if (search.trim()) {
      const q = search.toLowerCase();
      rows = rows.filter((r) => r.name.toLowerCase().includes(q) || r.variety.toLowerCase().includes(q) || r.description.toLowerCase().includes(q));
    }
    if (priceBand === "starter") rows = rows.filter((r) => r.priceIdr <= 3000000);
    if (priceBand === "collector") rows = rows.filter((r) => r.priceIdr > 3000000 && r.priceIdr <= 8000000);
    if (priceBand === "champion") rows = rows.filter((r) => r.priceIdr > 8000000);
    if (sort === "price-asc") rows.sort((a, b) => a.priceIdr - b.priceIdr);
    else if (sort === "price-desc") rows.sort((a, b) => b.priceIdr - a.priceIdr);
    else if (sort === "size-desc") rows.sort((a, b) => b.sizeCm - a.sizeCm);
    else if (sort === "rating") rows.sort((a, b) => b.rating - a.rating);
    else rows.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.soldCount - a.soldCount);
    return rows;
  }, [products, variety, search, sort, priceBand]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.koi.priceIdr * i.qty, 0);
  const shippingCost = form.shippingMethod === "Jabodetabek" ? 150000 : form.shippingMethod === "Jawa" ? 250000 : form.shippingMethod === "Luar Jawa" ? 450000 : 2500000;
  const total = subtotal + shippingCost;

  function showToast(msg: string) {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }

  function addToCart(koi: Koi) {
    setCart((prev) => {
      const found = prev.find((i) => i.koi.id === koi.id);
      if (found) return prev.map((i) => (i.koi.id === koi.id ? { ...i, qty: Math.min(i.qty + 1, koi.stock) } : i));
      return [...prev, { koi, qty: 1 }];
    });
    showToast(`${koi.name} — ${t(lang, "toastAdded")}`);
  }

  function setQty(id: number, qty: number) {
    setCart((prev) => prev.map((i) => (i.koi.id === id ? { ...i, qty: Math.max(1, Math.min(qty, i.koi.stock)) } : i)));
  }

  function removeItem(id: number) {
    setCart((prev) => prev.filter((i) => i.koi.id !== id));
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    if (!form.customerName.trim() || !form.phone.trim() || !form.email.trim() || !form.address.trim() || !form.city.trim()) {
      setFormError(lang === "id" ? "Mohon lengkapi semua data pemesanan." : "Please complete all order details.");
      return;
    }
    if (cart.length === 0) { setFormError(lang === "id" ? "Keranjang kosong." : "Cart is empty."); return; }
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: cart.map((i) => ({ productId: i.koi.id, quantity: i.qty })) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order failed");
      setOrderSuccess({ code: data.orderCode, total: data.total });
      setCart([]);
      // refresh stock
      const r2 = await fetch("/api/koi");
      const d2 = await r2.json();
      if (d2.products?.length) setProducts(d2.products);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Gagal membuat pesanan.");
    } finally {
      setPlacing(false);
    }
  }

  async function trackOrder() {
    if (!trackCode.trim()) return;
    setTrackLoading(true);
    setTrackResult(null);
    try {
      const res = await fetch(`/api/orders?code=${encodeURIComponent(trackCode.trim())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t(lang, "trackNotFound"));
      const o = data.order;
      setTrackResult(
        `${lang === "id" ? "Pesanan" : "Order"} ${o.orderCode} — ${o.customerName} • ${o.city} • ${formatIDR(o.total)} • ${o.status} • ${new Date(o.createdAt).toLocaleDateString(lang === "id" ? "id-ID" : "en-US")}`
      );
    } catch (err) {
      setTrackResult(err instanceof Error ? err.message : t(lang, "trackNotFound"));
    } finally {
      setTrackLoading(false);
    }
  }

  const waLink = `https://wa.me/6281234567890?text=${encodeURIComponent(t(lang, "waMsg"))}`;

  const features = [
    { icon: Award, title: t(lang, "feat1Title"), desc: t(lang, "feat1Desc") },
    { icon: ShieldCheck, title: t(lang, "feat2Title"), desc: t(lang, "feat2Desc") },
    { icon: Truck, title: t(lang, "feat3Title"), desc: t(lang, "feat3Desc") },
    { icon: HeartPulse, title: t(lang, "feat4Title"), desc: t(lang, "feat4Desc") },
    { icon: MessageCircle, title: t(lang, "feat5Title"), desc: t(lang, "feat5Desc") },
    { icon: Lock, title: t(lang, "feat6Title"), desc: t(lang, "feat6Desc") },
  ];

  const faqs = [
    { q: t(lang, "faq1Q"), a: t(lang, "faq1A") },
    { q: t(lang, "faq2Q"), a: t(lang, "faq2A") },
    { q: t(lang, "faq3Q"), a: t(lang, "faq3A") },
    { q: t(lang, "faq4Q"), a: t(lang, "faq4A") },
    { q: t(lang, "faq5Q"), a: t(lang, "faq5A") },
    { q: t(lang, "faq6Q"), a: t(lang, "faq6A") },
  ];

  const pricing = [
    {
      key: "starter", name: t(lang, "price1Name"), desc: t(lang, "price1Desc"),
      range: "Rp 1,5 jt – 3 jt", popular: false,
      items: [t(lang, "priceInc1"), t(lang, "priceInc2"), t(lang, "priceInc3"), t(lang, "priceInc4")],
    },
    {
      key: "collector", name: t(lang, "price2Name"), desc: t(lang, "price2Desc"),
      range: "Rp 3 jt – 8 jt", popular: true,
      items: [t(lang, "priceInc1"), t(lang, "priceInc2"), t(lang, "priceInc3"), t(lang, "priceInc4"), lang === "id" ? "Video koi HD sebelum kirim" : "HD koi video before shipping"],
    },
    {
      key: "champion", name: t(lang, "price3Name"), desc: t(lang, "price3Desc"),
      range: "Rp 8 jt+", popular: false,
      items: [t(lang, "priceInc1"), t(lang, "priceInc2"), t(lang, "priceInc3"), t(lang, "priceInc4"), lang === "id" ? "Prioritas breeder legendaris" : "Legendary breeder priority"],
    },
  ];

  function goToCatalog(band?: string) {
    if (band) setPriceBand(band);
    document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#FAF7F1] text-[#0F1E2E]">
      {/* ============ NAVBAR ============ */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-[#071422]/85 backdrop-blur-xl shadow-[0_12px_40px_-12px_rgba(7,20,34,0.5)]" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8" aria-label="Main navigation">
          <a href="#top" className="flex min-w-0 items-center gap-2" aria-label="Global Koi Alliance home">
            <img
              src="/logo.png"
              alt="Global Koi Alliance Logo"
              className="h-9 w-9 shrink-0 rounded-full bg-white object-contain p-0.5 sm:h-10 sm:w-10"
            />
            <span className="min-w-0 leading-tight">
              <span className="font-display block truncate text-sm font-extrabold tracking-tight text-white sm:text-base">
                Global Koi <span className="text-[#FF8A5C]">Alliance</span>
              </span>
              <span className="hidden truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60 sm:block">
                Est. 2012 • Niigata — Jakarta
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {[
              { href: "#katalog", label: t(lang, "navCatalog") },
              { href: "#keunggulan", label: t(lang, "navWhy") },
              { href: "#manfaat", label: t(lang, "navBenefits") },
              { href: "#testimoni", label: t(lang, "navTestimonials") },
              { href: "#paket", label: t(lang, "navPricing") },
              { href: "#faq", label: t(lang, "navFaq") },
            ].map((l) => (
              <a key={l.href} href={l.href} className="rounded-full px-3.5 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Language toggle */}
            <div className="flex items-center rounded-full border border-white/20 bg-white/10 p-0.5 backdrop-blur sm:p-1" role="group" aria-label="Language">
              <Globe className="ml-1.5 hidden h-3.5 w-3.5 text-white/70 sm:block" aria-hidden />
              {(["id", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-full px-2 py-1 text-[11px] font-bold uppercase transition sm:px-2.5 sm:text-xs ${lang === l ? "bg-white text-[#071422]" : "text-white/70 hover:text-white"}`}
                >
                  {l}
                </button>
              ))}
            </div>

            <button
              onClick={() => setTrackOpen(true)}
              className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:flex"
            >
              <Package className="h-4 w-4" aria-hidden /> {t(lang, "trackTitle")}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              aria-label={`${t(lang, "cartTitle")} (${cartCount})`}
              className="relative grid h-10 w-10 place-items-center rounded-full bg-white text-[#071422] shadow-lg transition hover:scale-105"
            >
              <ShoppingCart className="h-5 w-5" aria-hidden />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#FF5A2D] px-1 text-[11px] font-extrabold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <a href="#katalog" className="hidden rounded-full bg-[#FF5A2D] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/30 transition hover:bg-[#ff6b3d] md:block">
              {t(lang, "navCta")}
            </a>

            <button
              onClick={() => setMobileMenu((v) => !v)}
              aria-expanded={mobileMenu}
              aria-label="Toggle menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur lg:hidden"
            >
              {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {mobileMenu && (
          <div className="animate-fade-in border-t border-white/10 bg-[#071422]/95 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden">
            <div className="grid gap-1">
              {[
                { href: "#katalog", label: t(lang, "navCatalog") },
                { href: "#keunggulan", label: t(lang, "navWhy") },
                { href: "#manfaat", label: t(lang, "navBenefits") },
                { href: "#testimoni", label: t(lang, "navTestimonials") },
                { href: "#paket", label: t(lang, "navPricing") },
                { href: "#faq", label: t(lang, "navFaq") },
              ].map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMobileMenu(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/10">
                  {l.label}
                </a>
              ))}
              <button onClick={() => { setMobileMenu(false); setTrackOpen(true); }} className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-white/85 transition hover:bg-white/10">
                {t(lang, "trackTitle")}
              </button>
              <a href="#katalog" onClick={() => setMobileMenu(false)} className="mt-2 rounded-xl bg-[#FF5A2D] px-4 py-3.5 text-center text-sm font-bold text-white">
                {t(lang, "navCta")}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ============ HERO ============ */}
      <section id="top" className="relative overflow-hidden bg-[#071422] text-white">
        <div className="absolute inset-0" aria-hidden>
          <img src={HERO_IMG} alt="" className="animate-kenburns h-full w-full object-cover opacity-55" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#071422]/80 via-[#071422]/55 to-[#071422]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071422]/85 via-transparent to-transparent" />
          <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#FF5A2D]/20 blur-[120px]" />
          <div className="absolute -right-24 top-16 h-80 w-80 rounded-full bg-[#0E9F8A]/25 blur-[110px]" />
          {/* bubbles */}
          {[...Array(10)].map((_, i) => (
            <span
              key={i}
              className="bubble"
              style={{
                left: `${6 + i * 10}%`,
                width: `${8 + (i % 4) * 7}px`,
                height: `${8 + (i % 4) * 7}px`,
                animationDuration: `${9 + (i % 5) * 2.2}s`,
                animationDelay: `${i * 1.1}s`,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pt-40 lg:px-8 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="reveal inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-[#F5B544]" aria-hidden />
                {t(lang, "heroBadge")}
              </p>
              <h1 className="reveal reveal-delay-1 font-display mt-6 text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold leading-[1.02] tracking-tight">
                {t(lang, "heroTitle1")}{" "}
                <span className="text-shimmer">{t(lang, "heroTitle2")}</span>
              </h1>
              <p className="reveal reveal-delay-2 mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                {t(lang, "heroSub")}
              </p>
              <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#katalog" className="animate-pulse-ring inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A2D] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-[#ff6b3d]">
                  {t(lang, "heroCta1")} <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20">
                  <MessageCircle className="h-4 w-4" aria-hidden /> {t(lang, "heroCta2")}
                </a>
              </div>

              <dl className="reveal reveal-delay-4 mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { v: t(lang, "heroStat1"), l: t(lang, "heroStat1Label") },
                  { v: t(lang, "heroStat2"), l: t(lang, "heroStat2Label") },
                  { v: t(lang, "heroStat3"), l: t(lang, "heroStat3Label") },
                  { v: t(lang, "heroStat4"), l: t(lang, "heroStat4Label") },
                ].map((s) => (
                  <div key={s.l} className="rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur">
                    <dt className="sr-only">{s.l}</dt>
                    <dd className="font-display text-xl font-extrabold sm:text-2xl">{s.v}</dd>
                    <dd className="mt-1 text-[11px] font-medium uppercase tracking-wide text-white/60">{s.l}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Floating glass cards */}
            <div className="relative hidden lg:block" aria-hidden>
              <div className="animate-floaty relative overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl">
                <img src="https://images.pexels.com/photos/7261189/pexels-photo-7261189.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Premium Kohaku koi" className="h-[420px] w-full object-cover" />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/25 bg-[#071422]/55 p-4 backdrop-blur-xl">
                  <p className="text-sm font-bold">{t(lang, "floatCard1Title")}</p>
                  <p className="mt-0.5 text-xs text-white/70">{t(lang, "floatCard1Sub")}</p>
                  <p className="mt-2 text-lg font-extrabold text-[#FFB08A]">{formatIDR(2850000)} <span className="text-xs font-medium text-white/60">• {formatUSD(2850000)}</span></p>
                </div>
              </div>
              <div className="animate-floaty-slow absolute -left-10 top-8 flex items-center gap-3 rounded-2xl border border-white/25 bg-white/12 p-3.5 pr-5 shadow-xl backdrop-blur-xl">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0E9F8A] text-white"><ShieldCheck className="h-5 w-5" /></span>
                <span>
                  <span className="block text-sm font-bold">{t(lang, "floatCard2Title")}</span>
                  <span className="block text-xs text-white/70">{t(lang, "floatCard2Sub")}</span>
                </span>
              </div>
              <div className="animate-floaty absolute -right-4 bottom-24 flex items-center gap-3 rounded-2xl border border-white/25 bg-white/12 p-3.5 pr-5 shadow-xl backdrop-blur-xl" style={{ animationDelay: "1.2s" }}>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F5B544] text-[#071422]"><BadgeCheck className="h-5 w-5" /></span>
                <span>
                  <span className="block text-sm font-bold">{t(lang, "floatCard3Title")}</span>
                  <span className="block text-xs text-white/70">{t(lang, "floatCard3Sub")}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Social proof marquee */}
        <div className="relative border-t border-white/10 bg-white/[0.04] backdrop-blur">
          <p className="pt-5 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-white/50">{t(lang, "socialTitle")}</p>
          <div className="marquee-mask overflow-hidden py-4">
            <div className="animate-marquee flex w-max items-center gap-10 pr-10">
              {[...PRESS, ...PRESS].map((p, i) => (
                <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-white/65">
                  <Waves className="h-4 w-4 text-[#FF8A5C]" aria-hidden /> {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="keunggulan" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#071422] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
            <Sparkles className="h-3.5 w-3.5 text-[#F5B544]" aria-hidden /> {t(lang, "featBadge")}
          </p>
          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{t(lang, "featTitle")}</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{t(lang, "featSub")}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <article key={f.title} className={`reveal reveal-delay-${(i % 3) + 1} card-lift group rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm`}>
              <span className="grid h-13 w-13 place-items-center rounded-2xl bg-gradient-to-br from-[#071422] to-[#123a5c] p-3 text-white shadow-lg transition group-hover:from-[#FF5A2D] group-hover:to-[#F5B544]">
                <f.icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="font-display mt-5 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ CATALOG ============ */}
      <section id="katalog" className="scroll-mt-24 bg-[#071422] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white/90">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {t(lang, "catBadge")} • {t(lang, "liveStock")}
              </p>
              <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{t(lang, "catTitle")}</h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">{t(lang, "catSub")}</p>
            </div>
            <p className="text-sm text-white/60">
              {loading ? <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</span> : `${filtered.length} ${t(lang, "results")}`}
            </p>
          </div>

          {/* Filters */}
          <div className="reveal mt-8 rounded-3xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <label className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" aria-hidden />
                <span className="sr-only">{t(lang, "searchPh")}</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t(lang, "searchPh")}
                  className="w-full rounded-full border border-white/15 bg-white/10 py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/45 backdrop-blur transition focus:border-[#FF5A2D] focus:bg-white/15 focus:outline-none"
                />
              </label>
              <label className="relative">
                <span className="sr-only">{t(lang, "sortFeatured")}</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full appearance-none rounded-full border border-white/15 bg-[#0b2239] py-3 pl-4 pr-10 text-sm font-semibold text-white transition focus:border-[#FF5A2D] focus:outline-none lg:w-auto"
                >
                  <option value="featured">{t(lang, "sortFeatured")}</option>
                  <option value="price-asc">{t(lang, "sortPriceAsc")}</option>
                  <option value="price-desc">{t(lang, "sortPriceDesc")}</option>
                  <option value="size-desc">{t(lang, "sortSize")}</option>
                  <option value="rating">{t(lang, "sortRating")}</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" aria-hidden />
              </label>
            </div>
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Variety filter">
              {varieties.map((v) => (
                <button
                  key={v}
                  onClick={() => setVariety(v === "Semua" ? "Semua" : v)}
                  aria-pressed={variety === v}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${
                    variety === v ? "bg-[#FF5A2D] text-white shadow-lg shadow-orange-500/25" : "border border-white/15 bg-white/8 text-white/75 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {v === "Semua" ? t(lang, "allVarieties") : v}
                </button>
              ))}
            </div>
          </div>

          {/* Product grid */}
          {filtered.length === 0 ? (
            <div className="reveal mt-10 rounded-3xl border border-dashed border-white/20 bg-white/5 p-12 text-center">
              <Fish className="mx-auto h-10 w-10 text-white/40" aria-hidden />
              <h3 className="font-display mt-4 text-xl font-bold">{t(lang, "emptyTitle")}</h3>
              <p className="mt-2 text-sm text-white/60">{t(lang, "emptySub")}</p>
              <button onClick={() => { setSearch(""); setVariety("Semua"); setPriceBand("all"); }} className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#071422] transition hover:bg-white/90">
                {t(lang, "resetFilter")}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((koi, idx) => {
                const inCart = cart.find((i) => i.koi.id === koi.id);
                const out = koi.stock <= 0;
                return (
                  <article key={koi.id} className={`reveal reveal-delay-${(idx % 4) + 1} card-lift group flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-white text-[#0F1E2E] shadow-xl`}>
                    <div className="img-zoom relative aspect-[4/3] overflow-hidden bg-slate-200">
                      <img src={koi.imageUrl} alt={koi.name} loading="lazy" className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      {koi.badge && (
                        <span className="absolute left-3 top-3 rounded-full bg-[#FF5A2D] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-lg">{koi.badge}</span>
                      )}
                      <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                        {koi.variety} • {koi.grade}
                      </span>
                      <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                        <Star className="h-3 w-3 fill-[#F5B544] text-[#F5B544]" aria-hidden /> {(koi.rating / 10).toFixed(1)} • {koi.soldCount} {t(lang, "sold")}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-base font-extrabold leading-snug">{koi.name}</h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-600">{koi.description}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold text-slate-600">
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1"><Ruler className="h-3 w-3" aria-hidden /> {koi.sizeCm} {t(lang, "cm")}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1"><Calendar className="h-3 w-3" aria-hidden /> {koi.ageMonths} {t(lang, "months")}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1"><MapPinned className="h-3 w-3" aria-hidden /> {koi.origin}</span>
                      </div>
                      {/* stock bar */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span className={out ? "text-red-600" : koi.stock <= 2 ? "text-amber-600" : "text-emerald-600"}>
                            {out ? (lang === "id" ? "Habis" : "Sold out") : `${koi.stock} ${t(lang, "stockLeft")}`}
                          </span>
                          <span className="text-slate-400">{koi.gender}</span>
                        </div>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div className={`h-full rounded-full ${out ? "bg-red-500" : koi.stock <= 2 ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: `${Math.min(100, (koi.stock / 8) * 100)}%` }} />
                        </div>
                      </div>
                      <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
                        <div>
                          <p className="font-display text-lg font-extrabold leading-none">{formatIDR(koi.priceIdr)}</p>
                          <p className="mt-1 text-[11px] font-medium text-slate-500">≈ {formatUSD(koi.priceIdr)}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <button
                          onClick={() => addToCart(koi)}
                          disabled={out}
                          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#071422] py-3 text-xs font-bold text-white transition hover:bg-[#FF5A2D] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <ShoppingCart className="h-4 w-4" aria-hidden /> {inCart ? `${t(lang, "addToCart")} (${inCart.qty})` : t(lang, "addToCart")}
                        </button>
                        <button
                          onClick={() => setDetail(koi)}
                          aria-label={`${t(lang, "details")}: ${koi.name}`}
                          className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:border-[#071422] hover:bg-slate-50"
                        >
                          <Eye className="h-4 w-4" aria-hidden />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          <p className="mt-6 text-center text-xs text-white/45">{t(lang, "currencyNote")}</p>
        </div>
      </section>

      {/* ============ BENEFITS ============ */}
      <section id="manfaat" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal relative">
            <div className="img-zoom overflow-hidden rounded-[2rem] shadow-2xl">
              <img src={BENEFIT_IMG} alt="Koi swimming in a serene pond" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-3xl border border-white/60 bg-white/85 p-5 shadow-2xl backdrop-blur-xl sm:left-10 sm:right-auto sm:pr-8">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#0E9F8A] to-[#071422] text-white"><Leaf className="h-6 w-6" aria-hidden /></span>
              <div>
                <p className="font-display text-sm font-extrabold">{lang === "id" ? "25–40 Tahun Kehidupan" : "25–40 Years of Life"}</p>
                <p className="text-xs text-slate-600">{lang === "id" ? "Koi sehat tumbuh hingga 80 cm bersama keluarga Anda" : "Healthy koi grow up to 80 cm alongside your family"}</p>
              </div>
            </div>
          </div>
          <div>
            <p className="reveal inline-flex items-center gap-2 rounded-full bg-[#0E9F8A]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B7A6B]">
              <Leaf className="h-3.5 w-3.5" aria-hidden /> {t(lang, "benBadge")}
            </p>
            <h2 className="reveal reveal-delay-1 font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">{t(lang, "benTitle")}</h2>
            <p className="reveal reveal-delay-2 mt-4 leading-relaxed text-slate-600">{t(lang, "benSub")}</p>
            <ul className="mt-7 space-y-4">
              {[t(lang, "ben1"), t(lang, "ben2"), t(lang, "ben3"), t(lang, "ben4")].map((b, i) => (
                <li key={i} className={`reveal reveal-delay-${i + 1} flex gap-3.5`}>
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0E9F8A] text-white"><Check className="h-3.5 w-3.5" aria-hidden /></span>
                  <span className="text-sm leading-relaxed text-slate-700">{b}</span>
                </li>
              ))}
            </ul>
            <div className="reveal reveal-delay-4 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button onClick={() => goToCatalog()} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#071422] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#FF5A2D]">
                {t(lang, "benCta")} <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
              <p className="text-xs font-medium text-slate-500">{t(lang, "benNote")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section id="testimoni" className="scroll-mt-24 bg-gradient-to-b from-white to-[#F3EFE6] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#071422] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
              <Quote className="h-3.5 w-3.5 text-[#F5B544]" aria-hidden /> {t(lang, "testiBadge")}
            </p>
            <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{t(lang, "testiTitle")}</h2>
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="flex" aria-label="4.9 out of 5 stars">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-[#F5B544] text-[#F5B544]" aria-hidden />)}
              </span>
              <span className="text-sm font-bold">4.9/5</span>
              <span className="text-sm text-slate-500">• 3.200+ {lang === "id" ? "ulasan terverifikasi" : "verified reviews"}</span>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((tm, i) => (
              <figure key={tm.name} className={`reveal reveal-delay-${(i % 3) + 1} card-lift flex flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm`}>
                <span className="flex" aria-hidden>
                  {[...Array(5)].map((_, s) => <Star key={s} className="h-4 w-4 fill-[#F5B544] text-[#F5B544]" />)}
                </span>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">“{tm.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white ${tm.color}`} aria-hidden>{tm.initials}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">{tm.name}</span>
                    <span className="block truncate text-xs text-slate-500">{tm.loc}</span>
                    <span className="mt-0.5 block truncate text-[11px] font-semibold text-[#FF5A2D]">{tm.koi}</span>
                  </span>
                  <BadgeCheck className="ml-auto h-5 w-5 shrink-0 text-[#0E9F8A]" aria-label="Verified buyer" />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section id="paket" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#071422] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
            <Trophy className="h-3.5 w-3.5 text-[#F5B544]" aria-hidden /> {t(lang, "priceBadge")}
          </p>
          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{t(lang, "priceTitle")}</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{t(lang, "priceSub")}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricing.map((p, i) => (
            <article
              key={p.key}
              className={`reveal reveal-delay-${i + 1} relative flex flex-col rounded-[2rem] p-8 ${
                p.popular
                  ? "bg-[#071422] text-white shadow-2xl shadow-slate-900/25 lg:-translate-y-4 lg:scale-[1.02]"
                  : "border border-slate-200 bg-white shadow-sm"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#FF5A2D] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-lg">
                  {t(lang, "pricePopular")}
                </span>
              )}
              <h3 className="font-display text-xl font-extrabold">{p.name}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${p.popular ? "text-white/70" : "text-slate-600"}`}>{p.desc}</p>
              <p className="font-display mt-6 text-3xl font-extrabold tracking-tight">{p.range}</p>
              <p className={`mt-1 text-xs font-semibold uppercase tracking-wide ${p.popular ? "text-white/50" : "text-slate-400"}`}>{lang === "id" ? "per koi • sesuai individu" : "per koi • per individual"}</p>
              <p className={`mt-6 text-xs font-bold uppercase tracking-wider ${p.popular ? "text-[#F5B544]" : "text-[#FF5A2D]"}`}>{t(lang, "priceIncludes")}</p>
              <ul className="mt-3 flex-1 space-y-2.5">
                {p.items.map((it) => (
                  <li key={it} className="flex items-center gap-2.5 text-sm">
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${p.popular ? "text-[#F5B544]" : "text-[#0E9F8A]"}`} aria-hidden />
                    <span className={p.popular ? "text-white/85" : "text-slate-700"}>{it}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => goToCatalog(p.key)}
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full py-4 text-sm font-bold transition hover:-translate-y-0.5 ${
                  p.popular ? "bg-[#FF5A2D] text-white shadow-lg shadow-orange-500/30 hover:bg-[#ff6b3d]" : "bg-[#071422] text-white hover:bg-[#FF5A2D]"
                }`}
              >
                {t(lang, "priceCta")} <ArrowUpRight className="h-4 w-4" aria-hidden />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#071422] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
              <MessageCircle className="h-3.5 w-3.5 text-[#F5B544]" aria-hidden /> {t(lang, "faqBadge")}
            </p>
            <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{t(lang, "faqTitle")}</h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => {
              const open = faqOpen === i;
              return (
                <div key={i} className={`reveal rounded-3xl border transition ${open ? "border-[#FF5A2D]/40 bg-[#FFF7F2] shadow-lg shadow-orange-100" : "border-slate-200 bg-[#FAF7F1]"}`}>
                  <button
                    onClick={() => setFaqOpen(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-[15px] font-bold sm:text-base">{f.q}</span>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${open ? "rotate-180 bg-[#FF5A2D] text-white" : "bg-slate-200 text-slate-700"}`}>
                      <ChevronDown className="h-4 w-4" aria-hidden />
                    </span>
                  </button>
                  <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-relaxed text-slate-600">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="reveal mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-[#071422] p-6 text-white sm:flex-row sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#25D366] text-white"><Headset className="h-6 w-6" aria-hidden /></span>
              <div>
                <p className="font-display text-base font-bold">{lang === "id" ? "Masih ragu? Tim kami siap membantu." : "Still unsure? Our team is ready to help."}</p>
                <p className="text-sm text-white/65">{lang === "id" ? "Konsultasi gratis via WhatsApp, balas < 5 menit (08.00–21.00 WIB)." : "Free consultation via WhatsApp, replies in < 5 min (08:00–21:00 WIB)."}</p>
              </div>
            </div>
            <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1fb857]">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative overflow-hidden bg-[#071422] py-20 text-white lg:py-28">
        <div className="absolute inset-0" aria-hidden>
          <img src={CTA_IMG} alt="" className="h-full w-full object-cover opacity-30" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#071422] via-[#071422]/70 to-[#071422]" />
          <div className="absolute left-1/2 top-1/2 h-96 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5A2D]/15 blur-[130px]" />
        </div>
        <div className="reveal relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <img
            src="/logo.png"
            alt="Global Koi Alliance Logo"
            className="mx-auto h-16 w-16 rounded-full bg-white object-contain p-1 shadow-2xl shadow-orange-500/30"
          />
          <h2 className="font-display mt-7 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{t(lang, "ctaTitle")}</h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/70">{t(lang, "ctaSub")}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#katalog" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A2D] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-[#ff6b3d]">
              {t(lang, "ctaBtn1")} <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-4 text-sm font-bold backdrop-blur transition hover:bg-white/20">
              <MessageCircle className="h-4 w-4" aria-hidden /> {t(lang, "ctaBtn2")}
            </a>
          </div>
          <p className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/55">
            <span className="inline-flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" aria-hidden /> {t(lang, "secureNote")}</span>
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" aria-hidden /> {t(lang, "floatCard2Title")}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden /> {lang === "id" ? "Pengiriman hari yang sama (Jabodetabek)" : "Same-day delivery (Jabodetabek)"}</span>
          </p>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-[#050E18] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
            <div>
              <a href="#top" className="flex items-center gap-2.5">
                <img
                  src="/logo.png"
                  alt="Global Koi Alliance Logo"
                  className="h-10 w-10 rounded-full bg-white object-contain p-0.5"
                />
                <span className="font-display text-base font-extrabold">Global Koi <span className="text-[#FF8A5C]">Alliance</span></span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">{t(lang, "footerTag")}</p>
              <div className="mt-5 flex gap-2">
                {["IG", "TT", "YT", "WA"].map((s) => (
                  <a key={s} href={waLink} target="_blank" rel="noreferrer" aria-label={`Social ${s}`} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-xs font-extrabold text-white/70 transition hover:border-[#FF5A2D] hover:bg-[#FF5A2D] hover:text-white">
                    {s}
                  </a>
                ))}
              </div>
            </div>
            <nav aria-label="Shop links">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/50">{t(lang, "footerShop")}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#katalog" className="text-white/70 transition hover:text-white">{t(lang, "navCatalog")}</a></li>
                <li><button onClick={() => goToCatalog("starter")} className="text-white/70 transition hover:text-white">{t(lang, "price1Name")}</button></li>
                <li><button onClick={() => goToCatalog("collector")} className="text-white/70 transition hover:text-white">{t(lang, "price2Name")}</button></li>
                <li><button onClick={() => goToCatalog("champion")} className="text-white/70 transition hover:text-white">{t(lang, "price3Name")}</button></li>
              </ul>
            </nav>
            <nav aria-label="Help links">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/50">{t(lang, "footerHelp")}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#faq" className="text-white/70 transition hover:text-white">FAQ</a></li>
                <li><button onClick={() => setTrackOpen(true)} className="text-white/70 transition hover:text-white">{t(lang, "trackTitle")}</button></li>
                <li><a href="#keunggulan" className="text-white/70 transition hover:text-white">{t(lang, "navWhy")}</a></li>
                <li><a href="#paket" className="text-white/70 transition hover:text-white">{t(lang, "navPricing")}</a></li>
              </ul>
            </nav>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/50">{t(lang, "footerContact")}</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A5C]" aria-hidden /> Jl. Koi Raya No. 88, Jakarta Selatan 12430, Indonesia</li>
                <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-[#FF8A5C]" aria-hidden /> +62 812-3456-7890</li>
                <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 shrink-0 text-[#FF8A5C]" aria-hidden /> executive@gmail.com</li>
                <li className="flex items-center gap-2.5"><Clock className="h-4 w-4 shrink-0 text-[#FF8A5C]" aria-hidden /> 08.00–21.00 WIB • {lang === "id" ? "Setiap Hari" : "Every Day"}</li>
              </ul>
              <form className="mt-5 flex overflow-hidden rounded-full border border-white/15 bg-white/5 p-1" onSubmit={(e) => { e.preventDefault(); showToast(lang === "id" ? "Terima kasih! Anda terdaftar." : "Thanks! You're subscribed."); }}>
                <label className="sr-only" htmlFor="newsletter">Email</label>
                <input id="newsletter" type="email" required placeholder="Email" className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/40 focus:outline-none" />
                <button type="submit" aria-label="Subscribe" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FF5A2D] text-white transition hover:bg-[#ff6b3d]"><Send className="h-4 w-4" aria-hidden /></button>
              </form>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/45 sm:flex-row">
            <p>{t(lang, "footerRights")}</p>
            <div className="flex gap-5">
              <a href="#top" className="transition hover:text-white">{t(lang, "footerPrivacy")}</a>
              <a href="#top" className="transition hover:text-white">{t(lang, "footerTerms")}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ============ DETAIL MODAL ============ */}
      {detail && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={detail.name}>
          <button aria-label={t(lang, "detailClose")} onClick={() => setDetail(null)} className="animate-fade-in absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <div className="animate-modal-in relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem]">
            <button onClick={() => setDetail(null)} aria-label={t(lang, "detailClose")} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75">
              <X className="h-5 w-5" aria-hidden />
            </button>
            <div className="grid sm:grid-cols-2">
              <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[420px]">
                <img src={detail.imageUrl} alt={detail.name} className="absolute inset-0 h-full w-full object-cover" />
                {detail.badge && <span className="absolute left-4 top-4 rounded-full bg-[#FF5A2D] px-3 py-1 text-[11px] font-extrabold uppercase text-white">{detail.badge}</span>}
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5A2D]">{detail.variety} • Grade {detail.grade}</p>
                <h3 className="font-display mt-2 text-2xl font-extrabold leading-tight">{detail.name}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold">
                  <Star className="h-4 w-4 fill-[#F5B544] text-[#F5B544]" aria-hidden /> {(detail.rating / 10).toFixed(1)} <span className="font-normal text-slate-500">• {detail.soldCount} {t(lang, "sold")}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{detail.description}</p>
                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  {[
                    { k: t(lang, "size"), v: `${detail.sizeCm} ${t(lang, "cm")}` },
                    { k: t(lang, "age"), v: `${detail.ageMonths} ${t(lang, "months")}` },
                    { k: t(lang, "gender"), v: detail.gender },
                    { k: t(lang, "origin"), v: detail.origin },
                  ].map((r) => (
                    <div key={r.k} className="rounded-2xl bg-slate-50 p-3.5">
                      <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{r.k}</dt>
                      <dd className="mt-0.5 font-bold">{r.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> {detail.stock} {t(lang, "stockLeft")}
                </p>
                <p className="mt-4 text-xs font-medium text-slate-500">{t(lang, "detailGuarantee")}</p>
                <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-5">
                  <div>
                    <p className="font-display text-2xl font-extrabold">{formatIDR(detail.priceIdr)}</p>
                    <p className="text-xs text-slate-500">≈ {formatUSD(detail.priceIdr)}</p>
                  </div>
                </div>
                <div className="mt-5 flex gap-2">
                  <button onClick={() => { addToCart(detail); }} disabled={detail.stock <= 0} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#071422] py-4 text-sm font-bold text-white transition hover:bg-[#FF5A2D] disabled:opacity-40">
                    <ShoppingCart className="h-4 w-4" aria-hidden /> {t(lang, "detailAdd")}
                  </button>
                  <button onClick={() => { addToCart(detail); setDetail(null); setCartOpen(true); }} className="rounded-full bg-[#FF5A2D] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#ff6b3d]">
                    {t(lang, "checkout")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============ CART DRAWER ============ */}
      {cartOpen && (
        <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={t(lang, "cartTitle")}>
          <button aria-label={t(lang, "detailClose")} onClick={() => setCartOpen(false)} className="animate-fade-in absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <aside className="animate-drawer-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <h3 className="font-display flex items-center gap-2 text-lg font-extrabold">
                <ShoppingCart className="h-5 w-5 text-[#FF5A2D]" aria-hidden /> {t(lang, "cartTitle")} <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold">{cartCount}</span>
              </h3>
              <button onClick={() => setCartOpen(false)} aria-label={t(lang, "detailClose")} className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 transition hover:bg-slate-200"><X className="h-4 w-4" aria-hidden /></button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-3xl bg-slate-100 text-slate-400"><ShoppingCart className="h-7 w-7" aria-hidden /></span>
                <p className="font-display mt-5 text-lg font-bold">{t(lang, "cartEmpty")}</p>
                <p className="mt-1.5 text-sm text-slate-500">{t(lang, "cartEmptySub")}</p>
                <button onClick={() => { setCartOpen(false); goToCatalog(); }} className="mt-6 rounded-full bg-[#071422] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#FF5A2D]">{t(lang, "cartBrowse")}</button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-slate-100 overflow-y-auto p-5">
                  {cart.map((item) => (
                    <li key={item.koi.id} className="flex gap-4 py-4 first:pt-0">
                      <img src={item.koi.imageUrl} alt={item.koi.name} className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold">{item.koi.name}</p>
                        <p className="text-xs text-slate-500">{item.koi.variety} • {item.koi.sizeCm} {t(lang, "cm")}</p>
                        <p className="mt-1 text-sm font-extrabold">{formatIDR(item.koi.priceIdr * item.qty)}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button onClick={() => setQty(item.koi.id, item.qty - 1)} aria-label="Decrease quantity" className="grid h-7 w-7 place-items-center rounded-full border border-slate-200 transition hover:bg-slate-50"><Minus className="h-3.5 w-3.5" aria-hidden /></button>
                          <span className="min-w-6 text-center text-sm font-bold">{item.qty}</span>
                          <button onClick={() => setQty(item.koi.id, item.qty + 1)} aria-label="Increase quantity" className="grid h-7 w-7 place-items-center rounded-full border border-slate-200 transition hover:bg-slate-50"><Plus className="h-3.5 w-3.5" aria-hidden /></button>
                          <button onClick={() => removeItem(item.koi.id)} aria-label={`${t(lang, "remove")}: ${item.koi.name}`} className="ml-auto grid h-7 w-7 place-items-center rounded-full text-red-500 transition hover:bg-red-50"><Trash2 className="h-4 w-4" aria-hidden /></button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-slate-100 p-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{t(lang, "subtotal")}</span>
                    <span className="font-display text-lg font-extrabold">{formatIDR(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{lang === "id" ? "Ongkir dihitung saat checkout." : "Shipping calculated at checkout."}</p>
                  <button onClick={() => { setCartOpen(false); setCheckoutOpen(true); }} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A2D] py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-[#ff6b3d]">
                    {t(lang, "checkout")} <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400"><Lock className="h-3 w-3" aria-hidden /> {t(lang, "secureNote")}</p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* ============ CHECKOUT MODAL ============ */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={t(lang, "checkoutTitle")}>
          <button aria-label={t(lang, "detailClose")} onClick={() => { setCheckoutOpen(false); setOrderSuccess(null); }} className="animate-fade-in absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <div className="animate-modal-in relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem]">
            {orderSuccess ? (
              <div className="p-8 text-center sm:p-12">
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-600"><CheckCircle2 className="h-10 w-10" aria-hidden /></span>
                <h3 className="font-display mt-6 text-2xl font-extrabold">{t(lang, "orderSuccessTitle")}</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">{t(lang, "orderSuccessSub")}</p>
                <div className="mx-auto mt-7 grid max-w-sm gap-3 rounded-3xl bg-slate-50 p-6 text-left">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{t(lang, "orderCodeLabel")}</span>
                    <span className="font-mono font-extrabold tracking-wider">{orderSuccess.code}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{t(lang, "orderTotalLabel")}</span>
                    <span className="font-display font-extrabold">{formatIDR(orderSuccess.total)}</span>
                  </div>
                </div>
                <button onClick={() => { setCheckoutOpen(false); setOrderSuccess(null); }} className="mt-8 rounded-full bg-[#071422] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#FF5A2D]">
                  {t(lang, "orderDone")}
                </button>
              </div>
            ) : (
              <form onSubmit={placeOrder} className="p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-display flex items-center gap-2 text-xl font-extrabold"><Lock className="h-5 w-5 text-[#FF5A2D]" aria-hidden /> {t(lang, "checkoutTitle")}</h3>
                  <button type="button" onClick={() => setCheckoutOpen(false)} aria-label={t(lang, "detailClose")} className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 transition hover:bg-slate-200"><X className="h-4 w-4" aria-hidden /></button>
                </div>

                {/* Summary */}
                <div className="mt-5 rounded-3xl bg-slate-50 p-5">
                  <ul className="space-y-2">
                    {cart.map((i) => (
                      <li key={i.koi.id} className="flex items-center justify-between gap-3 text-sm">
                        <span className="min-w-0 truncate font-semibold">{i.koi.name} <span className="font-normal text-slate-400">× {i.qty}</span></span>
                        <span className="shrink-0 font-bold">{formatIDR(i.koi.priceIdr * i.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 space-y-1.5 border-t border-slate-200 pt-4 text-sm">
                    <div className="flex justify-between"><span className="text-slate-500">{t(lang, "subtotal")}</span><span className="font-semibold">{formatIDR(subtotal)}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">{lang === "id" ? "Ongkir" : "Shipping"}</span><span className="font-semibold">{formatIDR(shippingCost)}</span></div>
                    <div className="flex justify-between border-t border-slate-200 pt-2 text-base"><span className="font-bold">{lang === "id" ? "Total" : "Total"}</span><span className="font-display font-extrabold">{formatIDR(total)}</span></div>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">{t(lang, "coName")} *</span>
                    <input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition focus:border-[#FF5A2D] focus:bg-white focus:outline-none" placeholder="Budi Santoso" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">{t(lang, "coPhone")} *</span>
                    <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required inputMode="tel" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition focus:border-[#FF5A2D] focus:bg-white focus:outline-none" placeholder="0812xxxx" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">{t(lang, "coEmail")} *</span>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition focus:border-[#FF5A2D] focus:bg-white focus:outline-none" placeholder="email@contoh.com" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">{t(lang, "coAddress")} *</span>
                    <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required rows={2} className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition focus:border-[#FF5A2D] focus:bg-white focus:outline-none" placeholder={lang === "id" ? "Jalan, nomor rumah, patokan…" : "Street, house number, landmark…"} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">{t(lang, "coCity")} *</span>
                    <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition focus:border-[#FF5A2D] focus:bg-white focus:outline-none" placeholder="Jakarta Selatan" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">{t(lang, "coShipping")}</span>
                    <select value={form.shippingMethod} onChange={(e) => setForm({ ...form, shippingMethod: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition focus:border-[#FF5A2D] focus:bg-white focus:outline-none">
                      <option value="Jabodetabek">{t(lang, "shipJabodetabek")} — Rp 150 rb</option>
                      <option value="Jawa">{t(lang, "shipJawa")} — Rp 250 rb</option>
                      <option value="Luar Jawa">{t(lang, "shipLuarJawa")} — Rp 450 rb</option>
                      <option value="Internasional">{t(lang, "shipIntl")} — Rp 2,5 jt</option>
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">{t(lang, "coPayment")}</span>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {[
                        { v: "Transfer Bank", icon: Banknote, l: t(lang, "payTransfer") },
                        { v: "E-Wallet", icon: Wallet, l: t(lang, "payEwallet") },
                        { v: "Kartu Kredit", icon: CreditCard, l: t(lang, "payCard") },
                        { v: "COD", icon: Package, l: t(lang, "payCod") },
                      ].map((p) => (
                        <button
                          key={p.v}
                          type="button"
                          onClick={() => setForm({ ...form, paymentMethod: p.v })}
                          aria-pressed={form.paymentMethod === p.v}
                          className={`flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3.5 text-[11px] font-bold transition ${form.paymentMethod === p.v ? "border-[#FF5A2D] bg-[#FFF3ED] text-[#FF5A2D]" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"}`}
                        >
                          <p.icon className="h-5 w-5" aria-hidden /> {p.l}
                        </button>
                      ))}
                    </div>
                  </label>
                </div>

                {formError && <p role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{formError}</p>}

                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <button type="button" onClick={() => { setCheckoutOpen(false); setCartOpen(true); }} className="rounded-full border border-slate-200 px-6 py-4 text-sm font-bold text-slate-700 transition hover:bg-slate-50">
                    {t(lang, "coBack")}
                  </button>
                  <button type="submit" disabled={placing} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FF5A2D] py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-[#ff6b3d] disabled:opacity-60">
                    {placing ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {t(lang, "coProcessing")}</> : <><Check className="h-4 w-4" aria-hidden /> {t(lang, "coPlace")} • {formatIDR(total)}</>}
                  </button>
                </div>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-400"><Lock className="h-3 w-3" aria-hidden /> {t(lang, "secureNote")}</p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ============ TRACK MODAL ============ */}
      {trackOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={t(lang, "trackTitle")}>
          <button aria-label={t(lang, "detailClose")} onClick={() => setTrackOpen(false)} className="animate-fade-in absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <div className="animate-modal-in relative w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display flex items-center gap-2 text-lg font-extrabold"><Package className="h-5 w-5 text-[#FF5A2D]" aria-hidden /> {t(lang, "trackTitle")}</h3>
              <button onClick={() => setTrackOpen(false)} aria-label={t(lang, "detailClose")} className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 transition hover:bg-slate-200"><X className="h-4 w-4" aria-hidden /></button>
            </div>
            <p className="mt-2 text-sm text-slate-500">{lang === "id" ? "Masukkan kode pesanan yang Anda terima setelah checkout." : "Enter the order code you received after checkout."}</p>
            <div className="mt-5 flex gap-2">
              <input
                value={trackCode}
                onChange={(e) => setTrackCode(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") trackOrder(); }}
                placeholder={t(lang, "trackPh")}
                className="min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-mono uppercase transition focus:border-[#FF5A2D] focus:bg-white focus:outline-none"
              />
              <button onClick={trackOrder} disabled={trackLoading} className="shrink-0 rounded-full bg-[#071422] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#FF5A2D] disabled:opacity-60">
                {trackLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : t(lang, "trackBtn")}
              </button>
            </div>
            {trackResult && (
              <p role="status" className="mt-4 rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-medium leading-relaxed text-slate-700">{trackResult}</p>
            )}
          </div>
        </div>
      )}

      {/* ============ TOAST ============ */}
      {toast && (
        <div className="animate-toast-in fixed bottom-5 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#071422] px-5 py-4 text-white shadow-2xl" role="status">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-500"><Check className="h-4 w-4" aria-hidden /></span>
          <p className="min-w-0 flex-1 truncate text-sm font-semibold">{toast}</p>
          <button onClick={() => { setToast(null); setCartOpen(true); }} className="shrink-0 rounded-full bg-white/15 px-4 py-2 text-xs font-bold transition hover:bg-white/25">
            {t(lang, "viewCart")}
          </button>
        </div>
      )}

      {/* Floating cart button (mobile) */}
      {cartCount > 0 && !cartOpen && !checkoutOpen && (
        <button
          onClick={() => setCartOpen(true)}
          aria-label={`${t(lang, "cartTitle")} (${cartCount})`}
          className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-[#FF5A2D] py-3.5 pl-4 pr-5 text-sm font-bold text-white shadow-2xl shadow-orange-500/40 transition hover:scale-105 lg:hidden"
        >
          <ShoppingCart className="h-5 w-5" aria-hidden />
          {cartCount} • {formatIDR(subtotal)}
        </button>
      )}
    </div>
  );
}
