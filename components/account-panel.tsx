"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";

type User = { id: string; name: string; email: string; username?: string; role: "user" | "admin" };

const loginSchema = z.object({ identifier: z.string().min(1, "Enter your email or username"), password: z.string().min(1, "Enter your password") });
const registerSchema = z.object({ name: z.string().min(2, "Enter your name"), email: z.string().email("Enter a valid email"), password: z.string().min(8, "Use at least 8 characters") });
type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

async function fetchMe(): Promise<User | null> {
  const res = await fetch("/api/auth/me", { cache: "no-store" });
  if (res.ok) return (await res.json()).user as User;
  const refresh = await fetch("/api/auth/refresh", { method: "POST" });
  if (!refresh.ok) return null;
  const me = await fetch("/api/auth/me", { cache: "no-store" });
  if (!me.ok) return null;
  return (await me.json()).user as User;
}

export function AccountPanel() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    fetchMe()
      .then(setUser)
      .finally(() => setLoading(false));
  }, []);

  const login = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });
  const register = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const submitLogin = async (values: LoginForm) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (res.ok) {
      setUser(data.user);
      setNotice("");
    } else setNotice(data.message);
  };

  const submitRegister = async (values: RegisterForm) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (res.ok) {
      setUser(data.user);
      setNotice("");
    } else setNotice(data.message);
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  };

  if (loading) return <p className="mt-8 text-sm text-stone-500">Checking your session…</p>;

  if (user)
    return (
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-6">
          <h2 className="font-bold">Profile</h2>
          <p className="mt-2 text-sm text-stone-500">{user.name}</p>
          <p className="mt-1 text-sm text-stone-500">{user.email}</p>
          <p className="mt-3 inline-block rounded-full bg-[#d8fa63] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
            {user.role}
          </p>
        </div>
        <div className="rounded-3xl bg-white p-6">
          <h2 className="font-bold">Orders</h2>
          <p className="mt-2 text-sm text-stone-500">View your delivery updates.</p>
        </div>
        <div className="rounded-3xl bg-white p-6">
          <h2 className="font-bold">Session</h2>
          <Button onClick={logout} variant="outline" className="mt-4 w-full">
            Sign out
          </Button>
        </div>
      </div>
    );

  return (
    <div className="mt-8 max-w-md rounded-[2rem] bg-white p-6">
      <div className="flex gap-2 rounded-full bg-stone-100 p-1">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              setNotice("");
            }}
            className={`flex-1 rounded-full py-2 text-sm font-bold ${mode === m ? "bg-[#15211d] text-white" : "text-stone-500"}`}
          >
            {m === "login" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>

      {mode === "login" ? (
        <form onSubmit={login.handleSubmit(submitLogin)} className="mt-6 space-y-4">
          <label className="block text-sm font-bold">
            Email or username
            <input {...login.register("identifier")} className="mt-2 w-full rounded-xl border p-3 font-normal outline-none focus:border-[#15211d]" />
            {login.formState.errors.identifier && <small className="text-red-600">{login.formState.errors.identifier.message}</small>}
          </label>
          <label className="block text-sm font-bold">
            Password
            <input type="password" {...login.register("password")} className="mt-2 w-full rounded-xl border p-3 font-normal outline-none focus:border-[#15211d]" />
            {login.formState.errors.password && <small className="text-red-600">{login.formState.errors.password.message}</small>}
          </label>
          <Button disabled={login.formState.isSubmitting} className="w-full">
            {login.formState.isSubmitting ? "Signing in…" : "Sign in"}
          </Button>
        </form>
      ) : (
        <form onSubmit={register.handleSubmit(submitRegister)} className="mt-6 space-y-4">
          <label className="block text-sm font-bold">
            Name
            <input {...register.register("name")} className="mt-2 w-full rounded-xl border p-3 font-normal outline-none focus:border-[#15211d]" />
            {register.formState.errors.name && <small className="text-red-600">{register.formState.errors.name.message}</small>}
          </label>
          <label className="block text-sm font-bold">
            Email
            <input type="email" {...register.register("email")} className="mt-2 w-full rounded-xl border p-3 font-normal outline-none focus:border-[#15211d]" />
            {register.formState.errors.email && <small className="text-red-600">{register.formState.errors.email.message}</small>}
          </label>
          <label className="block text-sm font-bold">
            Password
            <input type="password" {...register.register("password")} className="mt-2 w-full rounded-xl border p-3 font-normal outline-none focus:border-[#15211d]" />
            {register.formState.errors.password && <small className="text-red-600">{register.formState.errors.password.message}</small>}
          </label>
          <Button disabled={register.formState.isSubmitting} className="w-full">
            {register.formState.isSubmitting ? "Creating account…" : "Create account"}
          </Button>
        </form>
      )}

      {notice && <p className="mt-4 text-sm font-medium text-[#b1432d]">{notice}</p>}
    </div>
  );
}