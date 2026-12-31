import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — ATMA Consultancy & Research | contact.atma.ai@gmail.com",
  description:
    "Get in touch with ATMA Consultancy Services. Schedule a consultation for AI integration, enterprise architecture, LLM deployment, or digital transformation. Email: contact.atma.ai@gmail.com",
  keywords: [
    "contact ATMA Consultancy",
    "AI consultancy contact",
    "hire AI consultants India",
    "contact.atma.ai@gmail.com",
    "AI consultancy quote",
  ],
  openGraph: {
    title: "Contact — ATMA Consultancy & Research",
    description:
      "Schedule a consultation with ATMA Consultancy Services. Email: contact.atma.ai@gmail.com",
  },
  alternates: {
    canonical: "https://atma-ai.co.in/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
