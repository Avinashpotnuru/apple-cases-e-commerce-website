"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
const schema = z.object({ name: z.string().min(2), email: z.string().email(), message: z.string().min(10) });
type Form = z.infer<typeof schema>;
export function ContactForm() {
  const [notice, setNotice] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Form>({ resolver: zodResolver(schema) });
  return (
    <form
      onSubmit={handleSubmit(async (v) => {
        const r = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(v),
        }).then((res) => res.json());
        setNotice(r.message);
        if (r.ok) reset();
      })}
      className="mt-8 space-y-4 rounded-[2rem] bg-white p-6"
    >
      <label className="block text-sm font-bold">
        Name
        <input {...register("name")} className="mt-2 w-full rounded-xl border p-3 font-normal" />
        {errors.name && <small className="text-red-600">Enter your name</small>}
      </label>
      <label className="block text-sm font-bold">
        Email
        <input {...register("email")} className="mt-2 w-full rounded-xl border p-3 font-normal" />
        {errors.email && <small className="text-red-600">Enter a valid email</small>}
      </label>
      <label className="block text-sm font-bold">
        How can we help?
        <textarea {...register("message")} className="mt-2 min-h-32 w-full rounded-xl border p-3 font-normal" />
        {errors.message && <small className="text-red-600">Tell us a little more</small>}
      </label>
      {notice && <p className="text-sm font-medium text-[#477a32]">{notice}</p>}
      <Button disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"}</Button>
    </form>
  );
}
