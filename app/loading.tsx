export default function Loading() {
  return (
    <main className="page grid grid-cols-2 gap-5 py-16 md:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div className="animate-pulse" key={i}>
          <div className="aspect-[.82] rounded-3xl bg-stone-200" />
          <div className="mt-4 h-4 w-2/3 rounded bg-stone-200" />
        </div>
      ))}
    </main>
  );
}
