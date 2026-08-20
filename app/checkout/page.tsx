"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCartStore } from "@/lib/store";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  address: z.string().min(8, "Enter a complete address"),
  payment: z.enum(["cod", "card"]),
});
type Form = z.infer<typeof schema>;
// CSR: address, validation, and cart controls need immediate in-browser feedback; totals are recalculated by the orders API.
export default function Checkout() {
  const { items, clear } = useCartStore();
  const [result, setResult] = useState<string>();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Form>({ resolver: zodResolver(schema), defaultValues: { payment: "cod" } });
  const subtotal = items.reduce((n, x) => n + x.product.price * x.quantity, 0);
  if (!items.length)
    return (
      <main className="page py-20 text-center">
        <h1 className="display text-4xl">Your bag is waiting.</h1>
        <Link href="/shop">
          <Button className="mt-6">Shop cases</Button>
        </Link>
      </main>
    );
  return (
    <main className="page py-12">
      <p className="eyebrow">One last step</p>
      <h1 className="display mt-2 text-5xl">Checkout</h1>
      {result ? (
        <div className="mt-8 rounded-3xl bg-[#d8fa63] p-8">
          <p className="eyebrow">Order confirmed</p>
          <h2 className="display mt-2 text-3xl">{result}</h2>
          <p className="mt-3 text-sm">We’ll send confirmation and delivery updates to your email.</p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(async (values) => {
            const res = await fetch("/api/orders", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...values,
                items: items.map((x) => ({
                  id: x.product.id,
                  model: x.model,
                  color: x.color,
                  quantity: x.quantity,
                })),
              }),
            }).then((r) => r.json());
            if (res.ok) {
              clear();
              setResult(`Your order ${res.orderId} is confirmed.`);
            } else setResult(res.message);
          })}
          className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]"
        >
          <div className="space-y-7 rounded-[2rem] bg-white p-6">
            <section>
              <h2 className="text-lg font-bold">Customer information</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {[
                  ["name", "Full name"],
                  ["email", "Email address"],
                ].map(([n, l]) => (
                  <label className="text-sm font-semibold" key={n}>
                    {l}
                    <input
                      {...register(n as keyof Form)}
                      className="mt-2 w-full rounded-xl border p-3 font-normal outline-none focus:border-[#15211d]"
                    />
                    {errors[n as keyof Form] && (
                      <span className="text-xs text-red-600">{errors[n as keyof Form]?.message}</span>
                    )}
                  </label>
                ))}
              </div>
            </section>
            <section>
              <h2 className="text-lg font-bold">Delivery address</h2>
              <label className="mt-4 block text-sm font-semibold">
                Street, city and PIN code
                <textarea
                  {...register("address")}
                  className="mt-2 min-h-24 w-full rounded-xl border p-3 font-normal outline-none focus:border-[#15211d]"
                />
                {errors.address && <span className="text-xs text-red-600">{errors.address.message}</span>}
              </label>
            </section>
            <section>
              <h2 className="text-lg font-bold">Payment method</h2>
              <label className="mt-3 flex gap-3 rounded-xl border p-4 text-sm">
                <input type="radio" value="cod" {...register("payment")} />
                Cash on delivery
              </label>
              <label className="mt-2 flex gap-3 rounded-xl border p-4 text-sm">
                <input type="radio" value="card" {...register("payment")} />
                Card on delivery
              </label>
            </section>
          </div>
          <aside className="h-fit rounded-[2rem] bg-[#15211d] p-6 text-white">
            <h2 className="display text-2xl">Order summary</h2>
            {items.map((x) => (
              <p className="mt-4 flex justify-between text-sm text-stone-300" key={x.product.id}>
                {x.product.name} × {x.quantity}
                <b className="text-white">{formatPrice(x.product.price * x.quantity)}</b>
              </p>
            ))}
            <p className="mt-6 border-t border-stone-600 pt-5 text-lg font-bold">
              Total <span className="float-right">{formatPrice(subtotal)}</span>
            </p>
            <Button variant="lime" disabled={isSubmitting} className="mt-6 w-full">
              {isSubmitting ? "Placing order…" : "Place secure order"}
            </Button>
          </aside>
        </form>
      )}
    </main>
  );
}
