import Link from "next/link";
export default function NotFound() {
  return (
    <main className="page py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-5xl">This case is missing.</h1>
      <Link className="mt-7 inline-block rounded-full bg-[#15211d] px-5 py-3 text-sm font-bold text-white" href="/shop">
        Browse all cases
      </Link>
    </main>
  );
}
