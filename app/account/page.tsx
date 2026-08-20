import { AccountPanel } from "@/components/account-panel";

export const dynamic = "force-dynamic";
export const metadata = { title: "My account" };
export default function Account() {
  return (
    <main className="page py-12">
      <p className="eyebrow">Your CaseAura</p>
      <h1 className="display mt-2 text-5xl">Hello there.</h1>
      <AccountPanel />
    </main>
  );
}