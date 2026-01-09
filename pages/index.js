import React from "react";
import Head from "next/head";
import HeroSection from "../components/HeroSection";
import WhatIsMasterDEX from "../components/WhatIsMasterDEX";
import HowItWorks from "../components/HowItWorks";
import ProductCapabilities from "../components/ProductCapabilities";
import SupportedNetworks from "../components/SupportedNetworks";
import CallToAction from "../components/CallToAction";
import FAQ from "../components/FAQ";
import BlogFeed from "../components/BlogFeed";
import Footer from "../components/Footer";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "MasterDEX",
    description:
      "Multichain decentralized exchange platform with AI-powered token discovery, portfolio tracking, and cross-chain swaps",
    url: "https://masterdex.xyz",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <Head>
        <title>MasterDEX | All-in-One Gateway to Decentralized Trading</title>
        <meta
          name="description"
          content="MasterDEX is a multichain DEX platform with AI-powered token discovery, portfolio tracking, and cross-chain swaps. Trade across Ethereum, Base, and Polygon."
        />
        <meta
          name="keywords"
          content="DEX, decentralized exchange, DeFi, multichain, swap, crypto trading, portfolio tracker, Ethereum, Base, Polygon"
        />
        <link rel="canonical" href="https://masterdex.xyz" />

        <meta
          property="og:title"
          content="MasterDEX | All-in-One Gateway to Decentralized Trading"
        />
        <meta
          property="og:description"
          content="AI-powered multichain DEX platform for token discovery, portfolio tracking, and cross-chain swaps."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://masterdex.xyz" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="MasterDEX | All-in-One Gateway to Decentralized Trading"
        />
        <meta
          name="twitter:description"
          content="AI-powered multichain DEX platform for token discovery, portfolio tracking, and cross-chain swaps."
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <main className="page">
        <HeroSection />
        <WhatIsMasterDEX />
        <HowItWorks />
        <ProductCapabilities />
        <SupportedNetworks />
        <CallToAction />
        <FAQ />
        <BlogFeed />
        <Footer />
      </main>
    </>
  );
}

