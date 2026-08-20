"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Bell,
  Boxes,
  ChevronDown,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Users,
  X,
} from "lucide-react";
import { Product } from "@/types/product";
import { weeklyRevenue } from "@/lib/admin-data";
import type { AdminOrder } from "@/lib/orders";
import { formatPrice } from "@/lib/utils";

type View = "Overview" | "Orders" | "Products" | "Inventory" | "Customers";
const navigation: { label: View; icon: typeof LayoutDashboard }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Orders", icon: ShoppingBag },
  { label: "Products", icon: Package },
  { label: "Inventory", icon: Boxes },
  { label: "Customers", icon: Users },
];
const statusColor = {
  Confirmed: "bg-amber-100 text-amber-800",
  Packed: "bg-sky-100 text-sky-800",
  Shipped: "bg-violet-100 text-violet-800",
  Delivered: "bg-emerald-100 text-emerald-800",
};

function OrdersTable({ orders }: { orders: AdminOrder[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead className="border-b text-[10px] uppercase tracking-[.14em] text-stone-500">
          <tr>
            <th className="pb-3 font-bold">Order</th>
            <th className="pb-3 font-bold">Customer</th>
            <th className="pb-3 font-bold">Item</th>
            <th className="pb-3 font-bold">Status</th>
            <th className="pb-3 text-right font-bold">Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr className="border-b last:border-0" key={order.id}>
              <td className="py-4 font-bold">
                {order.id}
                <span className="mt-1 block text-xs font-normal text-stone-500">{order.placedAt}</span>
              </td>
              <td className="py-4">{order.customer}</td>
              <td className="py-4 text-stone-600">{order.product}</td>
              <td className="py-4">
                <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${statusColor[order.status]}`}>
                  {order.status}
                </span>
              </td>
              <td className="py-4 text-right font-bold">{formatPrice(order.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminDashboard({ products, orders }: { products: Product[]; orders: AdminOrder[] }) {
  const [view, setView] = useState<View>("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [catalog, setCatalog] = useState(products);
  const filteredProducts = useMemo(
    () => catalog.filter((product) => product.name.toLowerCase().includes(search.toLowerCase())),
    [catalog, search],
  );
  const handleUpdatePrice = async (slug: string, data: { price: number; originalPrice?: number }) => {
    const res = await fetch(`/api/products/${slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.json());
    if (res.ok && res.product) {
      setCatalog((prev) => prev.map((p) => (p.slug === slug ? res.product : p)));
      return true;
    }
    window.alert(res.message ?? "Could not update the product.");
    return false;
  };
  const selectView = (next: View) => {
    setView(next);
    setMenuOpen(false);
  };
  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };
  const activeNavigation = (
    <nav className="space-y-1">
      {navigation.map(({ label, icon: Icon }) => (
        <button
          onClick={() => selectView(label)}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${view === label ? "bg-[#d8fa63] text-[#15211d]" : "text-stone-400 hover:bg-white/10 hover:text-white"}`}
          key={label}
        >
          <Icon size={17} />
          {label}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#f3f1ea] text-[#15211d]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 bg-[#15211d] p-5 lg:block">
        <p className="display text-2xl font-bold text-white">
          CaseAura<span className="text-[#d8fa63]">.</span>
        </p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-[.2em] text-stone-500">Admin console</p>
        <div className="mt-12">{activeNavigation}</div>
        <div className="absolute bottom-6 left-5 right-5 rounded-2xl bg-white/10 p-4">
          <p className="text-xs font-bold text-white">Need a hand?</p>
          <p className="mt-1 text-xs leading-5 text-stone-400">Review the fulfillment guide before dispatch.</p>
          <button className="mt-3 text-xs font-bold text-[#d8fa63]">Open guide →</button>
        </div>
      </aside>
      <div className="lg:pl-60">
        <header className="flex h-20 items-center justify-between border-b bg-[#f8f6ef] px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg border p-2 lg:hidden"
              aria-label="Open admin navigation"
            >
              <Menu size={19} />
            </button>
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-stone-500">CaseAura operations</p>
              <h1 className="display text-xl font-bold">{view}</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative rounded-full border bg-white p-2.5" aria-label="Notifications">
              <Bell size={17} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#ff7558]" />
            </button>
            <button className="flex items-center gap-2 rounded-full bg-[#15211d] py-1.5 pl-2 pr-3 text-xs font-bold text-white">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ff7558]">RS</span>Rhea
              <ChevronDown size={14} />
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-full border bg-white px-3 py-2.5 text-xs font-bold hover:bg-stone-50"
              aria-label="Sign out and return to the website"
            >
              <LogOut size={15} /> Exit
            </button>
          </div>
        </header>
        <main className="p-5 md:p-8">
          {view === "Overview" && <Overview orders={orders} />}
          {view === "Orders" && (
            <Panel title="Recent orders" action="Export orders">
              <OrdersTable orders={orders} />
            </Panel>
          )}
          {view === "Products" && (
            <ProductsPanel products={filteredProducts} search={search} setSearch={setSearch} onUpdatePrice={handleUpdatePrice} />
          )}
          {view === "Inventory" && <InventoryPanel products={catalog} />}
          {view === "Customers" && <CustomersPanel />}
        </main>
      </div>
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/30 lg:hidden">
          <aside className="h-full w-72 bg-[#15211d] p-5">
            <div className="flex items-center justify-between">
              <p className="display text-2xl font-bold text-white">CaseAura.</p>
              <button onClick={() => setMenuOpen(false)} aria-label="Close admin navigation" className="text-white">
                <X />
              </button>
            </div>
            <div className="mt-12">{activeNavigation}</div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Panel({ title, action, children }: { title: string; action?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm md:p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="display text-2xl font-bold">{title}</h2>
        {action && (
          <button className="rounded-full border px-4 py-2 text-xs font-bold hover:bg-stone-50">{action}</button>
        )}
      </div>
      {children}
    </section>
  );
}
function Overview({ orders }: { orders: AdminOrder[] }) {
  const maxRevenue = Math.max(...weeklyRevenue);
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Revenue today", "₹18,742", "+12.5% from yesterday", CreditCard],
          ["Orders today", "37", "+8 since yesterday", ShoppingBag],
          ["Average order", "₹1,562", "+4.2% this week", Package],
          ["Repeat buyers", "28%", "+2.3% this month", Users],
        ].map(([label, value, detail, Icon]) => {
          const StatIcon = Icon as typeof CreditCard;
          return (
            <div className="rounded-3xl bg-white p-5 shadow-sm" key={label as string}>
              <div className="flex justify-between">
                <p className="text-sm font-semibold text-stone-500">{label as string}</p>
                <StatIcon size={18} className="text-[#ff7558]" />
              </div>
              <p className="display mt-5 text-3xl font-bold">{value as string}</p>
              <p className="mt-2 text-xs font-semibold text-emerald-700">{detail as string}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_.65fr]">
        <Panel title="Revenue this week">
          <div className="mt-8 flex h-48 items-end gap-3">
            {weeklyRevenue.map((value, index) => (
              <div className="flex flex-1 flex-col items-center gap-2" key={index}>
                <div
                  style={{ height: `${(value / maxRevenue) * 100}%` }}
                  className={`w-full max-w-10 rounded-t-lg ${index === 5 ? "bg-[#ff7558]" : "bg-[#d8fa63]"}`}
                />
                <span className="text-[10px] font-bold text-stone-500">
                  {["M", "T", "W", "T", "F", "S", "S"][index]}
                </span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Attention needed">
          <div className="space-y-4 text-sm">
            <p className="flex justify-between border-b pb-3">
              <span>Orders awaiting pack</span>
              <b className="rounded-full bg-amber-100 px-2 text-amber-800">4</b>
            </p>
            <p className="flex justify-between border-b pb-3">
              <span>Low stock products</span>
              <b className="rounded-full bg-[#ffe0d9] px-2 text-[#b1432d]">2</b>
            </p>
            <p className="flex justify-between">
              <span>Unread customer notes</span>
              <b className="rounded-full bg-[#d8fa63] px-2">7</b>
            </p>
          </div>
        </Panel>
      </div>
      <div className="mt-5">
        <Panel title="Latest orders" action="View all orders">
          <OrdersTable orders={orders.slice(0, 4)} />
        </Panel>
      </div>
    </>
  );
}
function ProductsPanel({
  products,
  search,
  setSearch,
  onUpdatePrice,
}: {
  products: Product[];
  search: string;
  setSearch: (value: string) => void;
  onUpdatePrice: (slug: string, data: { price: number; originalPrice?: number }) => Promise<boolean>;
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState("");
  const [draftOriginal, setDraftOriginal] = useState("");
  const [saving, setSaving] = useState(false);

  const startEdit = (product: Product) => {
    setEditing(product.id);
    setDraftPrice(String(product.price));
    setDraftOriginal(String(product.originalPrice));
  };

  const save = async (product: Product) => {
    const price = Number(draftPrice);
    const originalPrice = Number(draftOriginal);
    if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(originalPrice) || originalPrice <= 0) return;
    setSaving(true);
    const ok = await onUpdatePrice(product.slug, { price, originalPrice });
    setSaving(false);
    if (ok) setEditing(null);
  };

  return (
    <Panel title="Catalog" action="Add product">
      <label className="mb-5 flex max-w-md items-center gap-2 rounded-xl bg-stone-100 px-3 py-2.5">
        <Search size={16} className="text-stone-500" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search catalog"
          className="w-full bg-transparent text-sm outline-none"
        />
      </label>
      <div className="space-y-3">
        {products.map((product) => (
          <div className="flex items-center gap-4 rounded-2xl border p-3" key={product.id}>
            <div className="relative h-14 w-12 overflow-hidden rounded-xl">
              <Image src={product.image} alt={product.name} fill className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold">{product.name}</p>
              <p className="text-xs text-stone-500">
                {product.collection} · {product.models.length} fits
              </p>
            </div>
            {editing === product.id ? (
              <div className="flex flex-wrap items-center justify-end gap-2">
                <label className="text-xs font-semibold">
                  Price
                  <input
                    type="number"
                    value={draftPrice}
                    onChange={(event) => setDraftPrice(event.target.value)}
                    className="mt-1 w-24 rounded-lg border px-2 py-1.5 text-sm font-bold outline-none focus:border-[#15211d]"
                  />
                </label>
                <label className="text-xs font-semibold">
                  MRP
                  <input
                    type="number"
                    value={draftOriginal}
                    onChange={(event) => setDraftOriginal(event.target.value)}
                    className="mt-1 w-24 rounded-lg border px-2 py-1.5 text-sm font-bold outline-none focus:border-[#15211d]"
                  />
                </label>
                <button
                  onClick={() => save(product)}
                  disabled={saving}
                  className="rounded-full bg-[#15211d] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50"
                >
                  {saving ? "Saving…" : "Save"}
                </button>
                <button onClick={() => setEditing(null)} className="rounded-full border px-3 py-1.5 text-xs font-bold">
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <p className="hidden text-sm font-bold sm:block">{formatPrice(product.price)}</p>
                <button onClick={() => startEdit(product)} className="rounded-full border px-3 py-1.5 text-xs font-bold">
                  Edit
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}
function InventoryPanel({ products }: { products: Product[] }) {
  return (
    <Panel title="Inventory status">
      <div className="space-y-4">
        {products.map((product, index) => (
          <div
            className="grid grid-cols-[1fr_auto] gap-3 rounded-2xl border p-4 sm:grid-cols-[1fr_100px_auto]"
            key={product.id}
          >
            <div>
              <p className="font-bold">{product.name}</p>
              <p className="mt-1 text-xs text-stone-500">{product.models.length} device models</p>
            </div>
            <div className="hidden sm:block">
              <div className="h-2 overflow-hidden rounded-full bg-stone-100">
                <div
                  className={`h-full ${index > 3 ? "bg-[#ff7558]" : "bg-[#d8fa63]"}`}
                  style={{ width: `${index > 3 ? 25 : 72 - index * 7}%` }}
                />
              </div>
            </div>
            <b className={`text-sm ${index > 3 ? "text-[#c94a32]" : ""}`}>
              {index > 3 ? 8 + index : 36 - index * 3} in stock
            </b>
          </div>
        ))}
      </div>
    </Panel>
  );
}
function CustomersPanel() {
  return (
    <Panel title="Customer snapshot">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Total customers", "1,284"],
          ["New this month", "173"],
          ["Returning customers", "358"],
        ].map(([label, value]) => (
          <div className="rounded-2xl bg-stone-100 p-5" key={label}>
            <p className="text-sm text-stone-500">{label}</p>
            <p className="display mt-2 text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm text-stone-500">
        Connect your customer database to view complete customer profiles and segments.
      </p>
    </Panel>
  );
}
