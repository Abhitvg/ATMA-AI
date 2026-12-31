import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Portal",
  description: "Secure client portal for ATMA Consultancy Services project updates and documents.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
