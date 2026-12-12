import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const koiProducts = sqliteTable("koi_products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  variety: text("variety").notNull(),
  description: text("description").notNull(),
  priceIdr: integer("price_idr").notNull(),
  sizeCm: integer("size_cm").notNull(),
  ageMonths: integer("age_months").notNull(),
  gender: text("gender").notNull().default("Jantan"),
  origin: text("origin").notNull(),
  grade: text("grade").notNull().default("A"),
  stock: integer("stock").notNull().default(1),
  imageUrl: text("image_url").notNull(),
  badge: text("badge"),
  rating: integer("rating").notNull().default(48),
  soldCount: integer("sold_count").notNull().default(0),
  isFeatured: integer("is_featured", { mode: "boolean" }).notNull().default(false),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderCode: text("order_code").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  shippingMethod: text("shipping_method").notNull(),
  paymentMethod: text("payment_method").notNull(),
  subtotal: integer("subtotal").notNull(),
  shippingCost: integer("shipping_cost").notNull(),
  total: integer("total").notNull(),
  status: text("status").notNull().default("Baru"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export const orderItems = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderId: integer("order_id").notNull().references(() => orders.id),
  productId: integer("product_id").notNull(),
  productName: text("product_name").notNull(),
  priceIdr: integer("price_idr").notNull(),
  quantity: integer("quantity").notNull().default(1),
});

export type KoiProduct = typeof koiProducts.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;