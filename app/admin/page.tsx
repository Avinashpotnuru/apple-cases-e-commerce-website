import { AdminDashboard } from "@/components/admin-dashboard";
import { getProducts, getAdminOrders } from "@/lib/api";
import { getAuthUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin dashboard", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const auth = await getAuthUser();
  if (!auth || auth.role !== "admin") redirect("/account");

  const [products, orders] = await Promise.all([getProducts(), getAdminOrders()]);
  return <AdminDashboard products={products} orders={orders} />;
}