import { NextResponse } from "next/server";
import { db } from "@/db";
import { koiProducts } from "@/db/schema";
import { SEED_KOI } from "@/lib/catalog";

export const dynamic = "force-dynamic";

async function ensureSeeded() {
  const existing = await db.select({ id: koiProducts.id }).from(koiProducts).limit(1);
  if (existing.length === 0) {
    await db.insert(koiProducts).values(
      SEED_KOI.map((k) => ({
        name: k.name,
        variety: k.variety,
        description: k.description,
        priceIdr: k.priceIdr,
        sizeCm: k.sizeCm,
        ageMonths: k.ageMonths,
        gender: k.gender,
        origin: k.origin,
        grade: k.grade,
        stock: k.stock,
        imageUrl: k.imageUrl,
        badge: k.badge,
        rating: k.rating,
        soldCount: k.soldCount,
        isFeatured: k.isFeatured,
      }))
    );
  }
}

export async function GET(req: Request) {
  try {
    await ensureSeeded();
    const { searchParams } = new URL(req.url);
    const variety = searchParams.get("variety");
    const q = (searchParams.get("q") || "").toLowerCase();
    const sort = searchParams.get("sort") || "featured";
    const maxPrice = searchParams.get("maxPrice");

    let rows = await db.select().from(koiProducts);

    if (variety && variety !== "Semua") {
      rows = rows.filter((r) => r.variety === variety);
    }
    if (q) {
      rows = rows.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.variety.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q)
      );
    }
    if (maxPrice) {
      const mp = Number(maxPrice);
      if (!Number.isNaN(mp)) rows = rows.filter((r) => r.priceIdr <= mp);
    }

    if (sort === "price-asc") rows.sort((a, b) => a.priceIdr - b.priceIdr);
    else if (sort === "price-desc") rows.sort((a, b) => b.priceIdr - a.priceIdr);
    else if (sort === "size-desc") rows.sort((a, b) => b.sizeCm - a.sizeCm);
    else if (sort === "rating") rows.sort((a, b) => b.rating - a.rating);
    else rows.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.soldCount - a.soldCount);

    const varieties = Array.from(new Set(rows.map((r) => r.variety)));
    return NextResponse.json({ products: rows, varieties, total: rows.length });
  } catch (e) {
    // Fallback to static seed if DB unavailable
    const fallback = SEED_KOI.map((k, i) => ({ id: i + 1, ...k, createdAt: new Date().toISOString() }));
    return NextResponse.json({ products: fallback, varieties: Array.from(new Set(fallback.map((r) => r.variety))), total: fallback.length, fallback: true });
  }
}
