import { db } from "@/db";
import { koiProducts } from "@/db/schema";
import { SEED_KOI, type Koi } from "@/lib/catalog";
import Landing from "@/components/Landing";

export const dynamic = "force-dynamic";

async function getProducts(): Promise<Koi[]> {
  try {
    const rows = await db.select().from(koiProducts);
    if (rows.length === 0) {
      // Auto-seed on first load so the catalog is never empty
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
      const seeded = await db.select().from(koiProducts);
      return seeded.map((r) => ({
        id: r.id,
        name: r.name,
        variety: r.variety,
        description: r.description,
        priceIdr: r.priceIdr,
        sizeCm: r.sizeCm,
        ageMonths: r.ageMonths,
        gender: r.gender,
        origin: r.origin,
        grade: r.grade,
        stock: r.stock,
        imageUrl: r.imageUrl,
        badge: r.badge,
        rating: r.rating,
        soldCount: r.soldCount,
        isFeatured: r.isFeatured,
      }));
    }
    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      variety: r.variety,
      description: r.description,
      priceIdr: r.priceIdr,
      sizeCm: r.sizeCm,
      ageMonths: r.ageMonths,
      gender: r.gender,
      origin: r.origin,
      grade: r.grade,
      stock: r.stock,
      imageUrl: r.imageUrl,
      badge: r.badge,
      rating: r.rating,
      soldCount: r.soldCount,
      isFeatured: r.isFeatured,
    }));
  } catch {
    return SEED_KOI.map((k, i) => ({ id: i + 1, ...k }));
  }
}

export default async function HomePage() {
  const products = await getProducts();
  return <Landing initialProducts={products} />;
}
