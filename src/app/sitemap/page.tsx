import type { Metadata } from "next";
import { SitemapContent } from "@/components/SitemapContent";

export const metadata: Metadata = {
  title: "Sitemap | Balangir Matru Surakhya",
  description:
    "Structured website sitemap for Balangir Matru Surakhya, Balangir, Odisha.",
};

export default function SitemapPage() {
  return <SitemapContent />;
}

