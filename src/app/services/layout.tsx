import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Services",
  description: "Residential, commercial, industrial, and 24/7 emergency solar panel cleaning services. Certified technicians, measurable results.",
};
export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
