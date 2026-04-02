import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "SolarClean Pro — a precision solar maintenance company built on expertise, reliability, and a mission to maximize every panel's potential.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
