"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <footer className="mt-20 bg-[#15211d] py-14 text-stone-200">
      <div className="page grid gap-10 md:grid-cols-3">
        <div>
          <div className="display text-3xl font-bold text-white">CaseAura.</div>
          <p className="mt-3 max-w-xs text-sm leading-6 text-stone-400">
            Cases with a point of view. Designed in India for your everyday carry.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div className="space-y-3">
            <p className="font-bold text-white">Explore</p>
            <Link className="block" href="/shop">
              Shop all
            </Link>
            <Link className="block" href="/collections/studio-prints">
              Collections
            </Link>
            <Link className="block" href="/about">
              Our story
            </Link>
          </div>
          <div className="space-y-3">
            <p className="font-bold text-white">Help</p>
            <Link className="block" href="/track-order">
              Track order
            </Link>
            <Link className="block" href="/faq">
              FAQs
            </Link>
            <Link className="block" href="/contact">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold text-white">A little color in your inbox.</p>
          <div className="mt-3 flex border-b border-stone-500 pb-2">
            <input
              className="w-full bg-transparent text-sm outline-none placeholder:text-stone-500"
              placeholder="Email address"
            />
            <button className="text-xs font-bold text-[#d8fa63]">JOIN</button>
          </div>
        </div>
      </div>
      <div className="page mt-10 border-t border-stone-700 pt-6 text-center text-xs text-stone-500">
        <p>© {new Date().getFullYear()} CaseAura. Crafted by Avinash Potnuru.</p>
      </div>
    </footer>
  );
}
