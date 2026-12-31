import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return {
    title: "Frequently Asked Questions | ATMA-AI",
    description: "Answers to the most common questions about ATMA-AI, our services, and AI consulting process.",
    openGraph: {
      title: "Frequently Asked Questions | ATMA-AI",
      description: "Answers to the most common questions about ATMA-AI, our services, and AI consulting process.",
    },
  };
}

const faqs = [
  {
    q: "What does ATMA-AI do?",
    a: "ATMA-AI is an elite AI and IT consultancy. We build and deploy custom enterprise architecture, tailored Large Language Models (LLMs), and neuro-symbolic AI systems for businesses."
  },
  {
    q: "What is Custom LLM Deployment?",
    a: "Custom LLM Deployment involves training and fine-tuning Large Language Models specifically on a company's private data, ensuring high accuracy, security, and relevance."
  },
  {
    q: "How does ATMA-AI handle Enterprise Architecture?",
    a: "We design cloud-native, high-availability backend systems capable of processing millions of requests with zero downtime, focusing on rigorous scalability and security."
  },
  {
    q: "What is Neuro-Symbolic AI?",
    a: "Neuro-Symbolic AI combines the learning capabilities of neural networks with the logical reasoning of symbolic AI, creating models that are both powerful and highly explainable."
  },
  {
    q: "Where does ATMA-AI operate?",
    a: "ATMA-AI operates globally, serving clients across India, the US, UK, and UAE."
  },
  {
    q: "Does ATMA-AI build web applications?",
    a: "Yes. Our full-stack development team builds end-to-end web and mobile applications using modern frameworks like Next.js, React, and Node.js."
  },
  {
    q: "How does ATMA-AI approach Data Security?",
    a: "We implement Zero-Trust architecture, rigorous penetration testing, and compliance-first security measures to protect enterprise data and AI models."
  },
  {
    q: "How can I partner with ATMA-AI?",
    a: "You can reach out to us at contact.atma.ai@gmail.com or use the contact form on our website to schedule an initial architecture consultation."
  }
];

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(faq => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a
              }
            }))
          })
        }}
      />
      <Navbar />
      <main className="flex-grow pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary-light mb-12 text-center">
          Frequently Asked Questions
        </h1>
        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-card p-6 rounded-2xl">
              <h2 className="text-xl font-bold font-heading text-primary-light mb-3">{faq.q}</h2>
              <p className="text-muted leading-relaxed">
                {faq.a.includes("contact.atma.ai@gmail.com") ? (
                  <>
                    {faq.a.split("contact.atma.ai@gmail.com")[0]}
                    <a href="mailto:contact.atma.ai@gmail.com" className="text-accent hover:underline">
                      contact.atma.ai@gmail.com
                    </a>
                    {faq.a.split("contact.atma.ai@gmail.com")[1]}
                  </>
                ) : (
                  faq.a
                )}
              </p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
