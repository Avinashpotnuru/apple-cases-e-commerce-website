import { products } from "../lib/products";
import { closeDatabaseConnection, getDatabase } from "../lib/mongodb";
import { hashPassword } from "../lib/auth";
import type { Order } from "../lib/orders";

const adminCredentials = { username: "avinash", password: "avinash@343", name: "Avinash", email: "avinash@caseaura.example" };

const seedOrders: Order[] = [
  {
    id: "ORD-20260818-481",
    customer: { name: "Aarav Shah", email: "aarav@example.com", address: "Mumbai, Maharashtra" },
    items: [{ id: "ca-01", name: "Moss Arc", model: "iPhone 17 Pro", color: "Moss", quantity: 1, unitPrice: 1499 }],
    payment: "cod",
    total: 1499,
    status: "Confirmed",
    createdAt: new Date(Date.now() - 12 * 60_000),
  },
  {
    id: "ORD-20260818-480",
    customer: { name: "Diya Kapoor", email: "diya@example.com", address: "Delhi, Delhi" },
    items: [{ id: "ca-06", name: "Night Garden", model: "iPhone 16", color: "Midnight", quantity: 1, unitPrice: 1799 }],
    payment: "card",
    total: 1799,
    status: "Packed",
    createdAt: new Date(Date.now() - 48 * 60_000),
  },
  {
    id: "ORD-20260818-479",
    customer: { name: "Kabir Mehta", email: "kabir@example.com", address: "Bengaluru, Karnataka" },
    items: [{ id: "ca-02", name: "Solar Grid", model: "iPhone 15 Pro", color: "Citrus", quantity: 1, unitPrice: 1699 }],
    payment: "cod",
    total: 1699,
    status: "Shipped",
    createdAt: new Date(Date.now() - 2 * 60 * 60_000),
  },
];

async function seed() {
  const db = await getDatabase();
  await db.collection("products").createIndex({ slug: 1 }, { unique: true });
  await db.collection("orders").createIndex({ id: 1 }, { unique: true });
  await db.collection("users").createIndex({ email: 1 }, { unique: true });
  await db.collection("users").createIndex({ username: 1 }, { unique: true, sparse: true });
  await Promise.all(
    products.map((product) =>
      db.collection("products").updateOne({ id: product.id }, { $set: product }, { upsert: true }),
    ),
  );
  await Promise.all(
    seedOrders.map((order) => db.collection("orders").updateOne({ id: order.id }, { $set: order }, { upsert: true })),
  );
  await seedAdmin(db);
  console.log(`Seeded ${products.length} products, ${seedOrders.length} orders, and the admin user.`);
}

async function seedAdmin(db: Awaited<ReturnType<typeof getDatabase>>) {
  const passwordHash = await hashPassword(adminCredentials.password);
  await db.collection("users").updateOne(
    { username: adminCredentials.username },
    {
      $set: {
        id: "admin-avinash",
        name: adminCredentials.name,
        email: adminCredentials.email,
        username: adminCredentials.username,
        passwordHash,
        role: "admin",
        createdAt: new Date(),
      },
      $setOnInsert: { refreshTokens: [] },
    },
    { upsert: true },
  );
}

seed()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(closeDatabaseConnection);
