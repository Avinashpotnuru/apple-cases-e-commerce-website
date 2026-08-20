import { ContactForm } from "@/components/contact-form";
export const metadata = { title: "Contact us" };
export default function Contact() {
  return (
    <main className="page grid gap-12 py-12 md:grid-cols-2">
      <div>
        <p className="eyebrow">Customer care</p>
        <h1 className="display mt-2 text-5xl">Let’s sort it out.</h1>
        <p className="mt-5 max-w-sm leading-7 text-stone-600">
          Need help finding your fit, checking an order, or making a return? Send us a note.
        </p>
        <p className="mt-8 text-sm font-bold">hello@caseaura.example</p>
      </div>
      <ContactForm />
    </main>
  );
}
