// SSG: the brand story is stable editorial content and needs no runtime data.
export const metadata = { title: "Our story" };
export default function About() {
  return (
    <main className="page py-16">
      <p className="eyebrow">Our story</p>
      <h1 className="display mt-4 max-w-4xl text-5xl leading-tight md:text-7xl">
        Your phone goes everywhere. <i className="font-normal text-[#ff7558]">Its case should say something.</i>
      </h1>
      <div className="mt-14 grid gap-8 text-lg leading-8 text-stone-600 md:grid-cols-2">
        <p>
          CaseAura began with a simple frustration: most protective cases looked like an afterthought. We make the one
          thing you touch hundreds of times a day feel more intentional.
        </p>
        <p>
          Our small studio pairs expressive original graphics with quiet, durable forms. Every design is made to fit
          precisely, feel good in hand, and take a bump without losing its point of view.
        </p>
      </div>
    </main>
  );
}
