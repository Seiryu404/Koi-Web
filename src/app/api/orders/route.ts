import { NextResponse } from "next/server";
import { db } from "@/db";
import { koiProducts, orders, orderItems } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

const SHIPPING: Record<string, number> = {
  "Jabodetabek": 150000,
  "Jawa": 250000,
  "Luar Jawa": 450000,
  "Internasional": 2500000,
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customerName, phone, email, address, city, shippingMethod, paymentMethod, items } = body as {
      customerName: string;
      phone: string;
      email: string;
      address: string;
      city: string;
      shippingMethod: string;
      paymentMethod: string;
      items: { productId: number; quantity: number }[];
    };

    if (!customerName?.trim() || !phone?.trim() || !email?.trim() || !address?.trim() || !city?.trim()) {
      return NextResponse.json({ error: "Data pemesanan belum lengkap." }, { status: 400 });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Keranjang kosong." }, { status: 400 });
    }

    // Validate stock & compute totals server-side
    let subtotal = 0;
    const validated: { productId: number; productName: string; priceIdr: number; quantity: number }[] = [];

    for (const it of items) {
      const [prod] = await db.select().from(koiProducts).where(eq(koiProducts.id, it.productId)).limit(1);
      if (!prod) return NextResponse.json({ error: `Produk #${it.productId} tidak ditemukan.` }, { status: 400 });
      const qty = Math.max(1, Math.min(10, Number(it.quantity) || 1));
      if (prod.stock < qty) {
        return NextResponse.json({ error: `Stok ${prod.name} tidak mencukupi (tersisa ${prod.stock}).` }, { status: 400 });
      }
      subtotal += prod.priceIdr * qty;
      validated.push({ productId: prod.id, productName: prod.name, priceIdr: prod.priceIdr, quantity: qty });
    }

    const shippingCost = SHIPPING[shippingMethod] ?? 250000;
    const total = subtotal + shippingCost;
    const orderCode = `GKA-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const [order] = await db
      .insert(orders)
      .values({
        orderCode,
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        city: city.trim(),
        shippingMethod,
        paymentMethod,
        subtotal,
        shippingCost,
        total,
      })
      .returning();

    await db.insert(orderItems).values(
      validated.map((v) => ({ orderId: order.id, ...v }))
    );

    // Decrement stock & increment sold
    for (const v of validated) {
      await db
        .update(koiProducts)
        .set({
          stock: sql`${koiProducts.stock} - ${v.quantity}`,
          soldCount: sql`${koiProducts.soldCount} + ${v.quantity}`,
        })
        .where(eq(koiProducts.id, v.productId));
    }

    return NextResponse.json({ success: true, orderCode, total, subtotal, shippingCost, orderId: order.id });
  } catch (e) {
    console.error("Order error", e);
    return NextResponse.json({ error: "Gagal membuat pesanan. Silakan coba lagi." }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");
    if (!code) return NextResponse.json({ error: "Kode pesanan diperlukan." }, { status: 400 });
    const [order] = await db.select().from(orders).where(eq(orders.orderCode, code.toUpperCase())).limit(1);
    if (!order) return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
    return NextResponse.json({ order, items });
  } catch {
    return NextResponse.json({ error: "Gagal mengambil pesanan." }, { status: 500 });
  }
}
