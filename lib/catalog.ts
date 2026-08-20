import { Product } from "@/types/product";
import { getDatabase } from "@/lib/mongodb";

const productProjection = { projection: { _id: 0 } };

export async function getProducts(): Promise<Product[]> {
  const db = await getDatabase();
  return db.collection<Product>("products").find({}, productProjection).sort({ name: 1 }).toArray();
}

export async function getProduct(slug: string): Promise<Product | null> {
  const db = await getDatabase();
  return db.collection<Product>("products").findOne({ slug }, productProjection);
}

export async function getProductsForCollection(slug: string): Promise<Product[]> {
  const collection = slug
    .split("-")
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");
  const db = await getDatabase();
  return db.collection<Product>("products").find({ collection }, productProjection).sort({ name: 1 }).toArray();
}

export async function getProductsForModel(model: string): Promise<Product[]> {
  const db = await getDatabase();
  return db.collection<Product>("products").find({ models: model }, productProjection).sort({ name: 1 }).toArray();
}

export async function getModels(): Promise<string[]> {
  const db = await getDatabase();
  return db.collection<Product>("products").distinct("models");
}

export async function searchProducts(query: string): Promise<Product[]> {
  const db = await getDatabase();
  const expression = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  return db
    .collection<Product>("products")
    .find({ $or: [{ name: expression }, { collection: expression }, { description: expression }] }, productProjection)
    .limit(24)
    .toArray();
}
