export const dynamic = "force-dynamic";
export const metadata = { title: "My orders" }; // SSR keeps authorization and personalized order history on the server.
export default function Orders() {
  return (
    <main className="page py-12">
      <p className="eyebrow">Order history</p>
      <h1 className="display mt-2 text-5xl">Your orders</h1>
      <div className="mt-8 rounded-3xl border border-dashed py-16 text-center text-sm text-stone-500">
        No orders found. Sign in to view your order history.
      </div>
    </main>
  );
}
