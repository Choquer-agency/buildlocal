import { Metadata } from "next";
import { getStaticDomainConfig } from "@/lib/getStaticDomainConfig";
import { ClientLayout } from "@/components/ClientLayout";
import { Nav } from "@/components/Nav";
import { CtaBanner } from "@/components/CtaBanner";
import { MobileCta } from "@/components/MobileCta";
import { Footer } from "@/components/Footer";
import { FAQContent } from "./FAQContent";
import { getExpandedFaqs } from "@/content/shared";

export async function generateMetadata(): Promise<Metadata> {
  const config = getStaticDomainConfig();
  const title = `FAQ | ${config.brandName} — Frequently Asked Questions`;
  const description = `Common questions about ${config.brandName}'s websites and local marketing for small businesses. Learn about our $3,500 outright website, marketing plans from $300/month, the process, and what's included.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://${config.domain}/faq`,
      siteName: config.brandName,
      images: [
        {
          url: `https://${config.domain}/images/og-default.jpg`,
          width: 1200,
          height: 630,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: `https://${config.domain}/faq`,
    },
  };
}

export default function FAQPage() {
  const config = getStaticDomainConfig();

  // Same data source FAQContent renders, so structured data matches visible text exactly.
  const faqs = getExpandedFaqs(config.locality, config.region, config.slug);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <ClientLayout domain={config.domain} region={config.region}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav brandName={config.brandName} />
      <FAQContent
        locality={config.locality}
        region={config.region}
        slug={config.slug}
      />
      <MobileCta />
      <CtaBanner />
      <Footer brandName={config.brandName} />
    </ClientLayout>
  );
}
