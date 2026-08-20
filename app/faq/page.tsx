const faqs = [
  [
    "Will my case fit exactly?",
    "Each product lists compatible iPhone models. Choose your exact model before adding it to your bag.",
  ],
  [
    "How long does delivery take?",
    "Orders are usually dispatched within two business days. Delivery timing depends on your location.",
  ],
  ["Can I return a case?", "Yes. Unused cases can be returned within seven days of delivery."],
  ["Are the cases MagSafe compatible?", "Compatibility is called out in the product features for each case."],
];
export const metadata = { title: "Frequently asked questions" };
export default function FAQ() {
  return (
    <main className="page max-w-4xl py-12">
      <p className="eyebrow">Help center</p>
      <h1 className="display mt-2 text-5xl">Questions, answered.</h1>
      <div className="mt-10 divide-y border-y">
        {faqs.map(([q, a]) => (
          <details className="group py-5" key={q}>
            <summary className="cursor-pointer list-none font-bold">
              {q}
              <span className="float-right text-[#ff7558] group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">{a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
