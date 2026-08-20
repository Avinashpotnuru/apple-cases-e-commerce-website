import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://caseaura.example"),
  title: { default: "CaseAura | iPhone cases with a point of view", template: "%s | CaseAura" },
  description: "Protective iPhone cases in expressive colors and considered materials.",
  openGraph: { type: "website", siteName: "CaseAura", title: "CaseAura" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="bg-[#15211d] py-2 text-center text-[10px] font-bold tracking-[.16em] text-white sm:text-xs">
          FREE SHIPPING · 7-DAY EASY RETURNS · CASH ON DELIVERY
        </div>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
