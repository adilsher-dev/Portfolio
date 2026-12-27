import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const font = Sora({ subsets: ["latin"], variable: "--font" });
export const metadata: Metadata = {
  title: "Adil Sher | Software Developer & AI Enthusiast",
  description: "Portfolio of Adil Sher, Computer Engineering student at AMU building full-stack, GenAI, RAG and agentic AI projects.",
  openGraph: { title: "Adil Sher | Portfolio", type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={font.variable}><body>{children}</body></html>;
}
