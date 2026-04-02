import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact",
  description: "Request a solar panel cleaning service, get a free assessment, or reach our team. We respond within 2 hours.",
};
export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
