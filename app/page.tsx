import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { getModels, getProducts } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ModelRail } from "@/components/model-rail";
// ISR: editorial and catalog content can refresh hourly without per-request rendering.
export const dynamic = "force-dynamic";
export default async function Home() {
  const [products, models] = await Promise.all([getProducts(), getModels()]);
  return (
    <main>
      <section className="page grid min-h-[580px] gap-8 py-8 md:grid-cols-[1.05fr_.95fr] md:py-12">
        <div className="flex flex-col justify-center pb-8">
          <p className="eyebrow">Designed for the daily carry</p>
          <h1 className="display mt-5 max-w-xl text-5xl leading-[.95] sm:text-6xl lg:text-7xl">
            Cases that match your iPhone. <i className="font-normal text-[#ff7558]">And your style.</i>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-stone-600">
            Premium protection, bold designs, and precision-fit cases made for your iPhone.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop">
              <Button>
                Shop cases <ArrowUpRight size={16} />
              </Button>
            </Link>
            <Link href="/collections/studio-prints">
              <Button variant="outline">Explore collections</Button>
            </Link>
          </div>
          <div className="mt-10 flex gap-7 text-xs font-semibold">
            <span className="flex items-center gap-2">
              <ShieldCheck size={17} />
              Drop tested
            </span>
            <span className="flex items-center gap-2">
              <Sparkles size={17} />
              Made to last
            </span>
          </div>
        </div>
        <div className="relative min-h-[400px] overflow-hidden rounded-[2rem] bg-[#d8fa63]">
          <Image
            src="https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=1400&q=85"
            alt="Moss green iPhone case"
            fill
            priority
            className="object-cover mix-blend-multiply"
          />
          <div className="absolute bottom-6 left-6 rounded-2xl bg-white/90 px-4 py-3 backdrop-blur">
            <p className="eyebrow">The everyday edit</p>
            <p className="mt-1 text-sm font-bold">Protection, not compromise.</p>
          </div>
        </div>
      </section>
      <ModelRail models={models} />
      <section className="page py-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Just landed</p>
            <h2 className="display mt-2 text-4xl">Made to be noticed.</h2>
          </div>
          <Link className="text-sm font-bold underline underline-offset-4" href="/shop">
            View all cases
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
      </section>
      <section className="page grid gap-4 md:grid-cols-2">
        <div className="relative min-h-[370px] overflow-hidden rounded-[2rem] bg-[#ff7558] p-8">
          <Image
            src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1000&q=80"
            fill
            alt="Floral phone case"
            className="object-cover opacity-75 mix-blend-multiply"
          />
          <div className="relative">
            <p className="eyebrow text-[#15211d]">Studio prints</p>
            <h2 className="display mt-3 max-w-xs text-4xl">A brighter kind of protection.</h2>
            <Link
              className="mt-6 inline-flex rounded-full bg-[#15211d] px-5 py-3 text-sm font-bold text-white"
              href="/collections/studio-prints"
            >
              Meet the artists
            </Link>
          </div>
        </div>
        <div className="flex min-h-[370px] flex-col justify-between rounded-[2rem] bg-[#15211d] p-8 text-white">
          <div>
            <p className="eyebrow text-stone-400">A considered carry</p>
            <h2 className="display mt-3 max-w-sm text-4xl">Good design is in the details.</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <p>
              <Truck className="mb-2 text-[#d8fa63]" />
              Free shipping above ₹999
            </p>
            <p>
              <ShieldCheck className="mb-2 text-[#d8fa63]" />
              7-day easy returns
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
