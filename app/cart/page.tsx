import { CartView } from "@/components/cart-view";
export const metadata = { title: "Your Cart" };
export default function Cart() {
  return (
    <main className="page py-12">
      <p className="eyebrow">Your selection</p>
      <h1 className="display mt-2 text-5xl">Cart</h1>
      <CartView />
    </main>
  );
}
