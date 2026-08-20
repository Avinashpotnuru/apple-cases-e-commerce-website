import { Search } from "lucide-react";
export const dynamic = "force-dynamic";
export const metadata = { title: "Track your order" };
// SSR: order lookup is intentionally dynamic so customer-specific status is never cached.
export default function TrackOrder() {
  return (
    <main className="page max-w-3xl py-16">
      <p className="eyebrow">Order updates</p>
      <h1 className="display mt-2 text-5xl">Track your order.</h1>
      <p className="mt-4 text-stone-600">
        Enter the order ID from your confirmation email and the phone number used at checkout.
      </p>
      <form className="mt-8 rounded-[2rem] bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold">
            Order ID
            <input placeholder="ORD-20260818-001" className="mt-2 w-full rounded-xl border p-3 font-normal" />
          </label>
          <label className="text-sm font-bold">
            Phone number
            <input type="tel" className="mt-2 w-full rounded-xl border p-3 font-normal" />
          </label>
        </div>
        <button className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#15211d] px-5 py-3 text-sm font-bold text-white">
          <Search size={16} />
          Track order
        </button>
      </form>
    </main>
  );
}
