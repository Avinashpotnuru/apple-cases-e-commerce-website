"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

export function ModelRail({ models }: { models: string[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => rail.current?.scrollBy({ left: direction * 260, behavior: "smooth" });

  return (
    <section className="border-y bg-white py-8">
      <div className="page flex items-center gap-4">
        <div className="flex shrink-0 items-center gap-1">
          <p className="text-sm font-bold">Find your fit</p>
          <button
            onClick={() => scroll(-1)}
            aria-label="Show previous iPhone models"
            className="grid h-7 w-7 place-items-center rounded-full border hover:bg-stone-100"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Show more iPhone models"
            className="grid h-7 w-7 place-items-center rounded-full border bg-[#d8fa63] hover:bg-[#c9ec52]"
          >
            <ChevronRight size={15} />
          </button>
        </div>
        <div
          ref={rail}
          className="scrollbar-none flex min-w-0 items-center gap-3 overflow-x-auto overflow-y-hidden py-1"
        >
          {models.map((model) => (
            <Link
              className="shrink-0 rounded-full border px-4 py-2 text-xs font-semibold hover:bg-[#d8fa63]"
              href={`/shop/${model.toLowerCase().replaceAll(" ", "-")}`}
              key={model}
            >
              {model}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
