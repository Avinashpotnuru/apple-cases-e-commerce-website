"use client";
import Link from "next/link";
import { Menu, Search, ShoppingBag, Heart, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/lib/store";

const links = [
  ["Shop", "/shop"],
  ["iPhone Models", "/shop/iphone-17-pro"],
  ["Collections", "/collections/studio-prints"],
  ["Offers", "/shop"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const [pastScrollThreshold, setPastScrollThreshold] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const count = useCartStore((s) => s.items.reduce((n, item) => n + item.quantity, 0));
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  useEffect(() => {
    const updateHeader = () => {
      // Use viewport height rather than the full page height so the state changes predictably on every route.
      setPastScrollThreshold(window.scrollY >= window.innerHeight * 0.25);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, []);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => setIsAdmin(data.ok && data.user?.role === "admin"))
      .catch(() => setIsAdmin(false));
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,color] duration-500 ease-in-out ${pastScrollThreshold ? "border-white/15 bg-[#15211d] text-white" : "border-stone-200 bg-[#f8f6ef]"}`}
    >
      <div className="page flex h-18 items-center justify-between gap-4 py-3">
        <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open navigation">
          <Menu size={22} />
        </button>
        <Link href="/" className="display text-2xl font-bold tracking-tight">
          CaseAura<span className="text-[#ff7558]">.</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <Link className="text-sm font-medium hover:text-[#ff7558]" href={href} key={label}>
              {label}
            </Link>
          ))}
          {isAdmin && (
            <Link className="text-sm font-bold text-[#ff7558] hover:underline" href="/admin">
              Admin
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-3 sm:gap-4">
          <Link aria-label="Search" href="/search">
            <Search size={20} />
          </Link>
          <Link className="hidden sm:block" aria-label="Account" href="/account">
            <UserRound size={20} />
          </Link>
          <Link className="hidden sm:block" aria-label="Wishlist" href="/wishlist">
            <Heart size={20} />
          </Link>
          <Link className="relative" aria-label="Cart" href="/cart">
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-[#ff7558] px-1 text-[9px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-[60] isolate bg-[#f8f6ef] p-6 text-[#15211d] md:hidden">
          <div className="flex justify-between">
            <b className="display text-2xl">CaseAura.</b>
            <button onClick={() => setOpen(false)} aria-label="Close navigation">
              <X />
            </button>
          </div>
          <nav className="mt-16 flex flex-col gap-7 text-3xl font-semibold">
            {links.map(([label, href]) => (
              <Link onClick={() => setOpen(false)} href={href} key={label}>
                {label}
              </Link>
            ))}
            <Link href="/account">Account</Link>
            <Link href="/wishlist">Wishlist</Link>
            {isAdmin && (
              <Link className="font-bold text-[#ff7558]" href="/admin">
                Admin
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
