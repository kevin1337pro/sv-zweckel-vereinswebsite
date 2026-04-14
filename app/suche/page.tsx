import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPageClient } from "@/components/search-page-client";

export const metadata: Metadata = {
  title: "Suche | SV Zweckel",
  description: "Suche nach News, Seiten und Spielerprofilen.",
};

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchPageClient />
    </Suspense>
  );
}
