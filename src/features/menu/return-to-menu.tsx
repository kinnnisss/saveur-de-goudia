"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { menuQuery, readMenuFilters } from "./catalogue";

export function ReturnToMenu() {
  const query = menuQuery(readMenuFilters(useSearchParams()));
  return <Link href={`/menu${query ? `?${query}` : ""}`}>Le menu</Link>;
}
