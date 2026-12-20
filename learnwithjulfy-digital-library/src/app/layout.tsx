import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnWithJulfy Digital Library",
  description: "The permanent digital archive of LearnWithJulfy monthly publications.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://learnwithjulfy-digital-library.vercel.app"),
  openGraph: {
    title: "LearnWithJulfy Digital Library",
    description: "Knowledge. Reflection. Transformation.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="bn"><body>{children}</body></html>;
}
