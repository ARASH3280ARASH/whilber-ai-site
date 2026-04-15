import type { Service } from "@/lib/types";
import { servicesPartA } from "./part-a";
import { servicesPartB } from "./part-b";
import { servicesPartC } from "./part-c";
import { servicesPartD } from "./part-d";

export const allServices: Service[] = [
  ...servicesPartA,
  ...servicesPartB,
  ...servicesPartC,
  ...servicesPartD,
];

export function getServiceBySlug(slug: string): Service | undefined {
  return allServices.find((s) => s.slug === slug);
}

export function getServicesByCategory(categoryKey: string): Service[] {
  return allServices.filter((s) => s.categoryKey === categoryKey);
}
