import React from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./Accordion";

const faqs = [
  {
    question: "What is MasterDEX?",
    answer:
      "MasterDEX is a multichain decentralized exchange platform that combines AI-powered token discovery, a comprehensive DEX explorer, portfolio tracking, and seamless cross-chain swaps. It's designed to be your all-in-one gateway to decentralized trading. Our platform aggregates liquidity from multiple DEXs across different blockchains, providing you with the best rates and optimal routing for your trades. Whether you're a DeFi veteran or just getting started, MasterDEX simplifies the complex world of decentralized finance into one intuitive interface.",
  },
  {
    question: "Is MasterDEX a DEX aggregator?",
    answer:
      "MasterDEX goes beyond traditional DEX aggregation. While it aggregates liquidity and finds optimal swap routes across multiple DEXs, it also provides AI-powered market insights, portfolio analytics, token discovery tools, and a unified interface for exploring the entire DeFi ecosystem. Unlike simple aggregators, MasterDEX offers intelligent token recommendations, real-time portfolio tracking across all your wallets and chains, and advanced trading features that help you make informed decisions. Think of it as your complete DeFi command center, not just a swap aggregator.",
  },
  {
    question: "Which blockchains does MasterDEX support?",
    answer:
      "MasterDEX currently supports Ethereum, Base, Polygon, Optimism, Arbitrum, Avalanche, BNB Chain, and Blast networks. We're continuously expanding our multichain support to include more active DeFi ecosystems. Our goal is to provide seamless access to liquidity across all major blockchain networks, allowing you to trade, track, and manage your assets regardless of which chain they're on. New networks are added regularly based on community demand and DeFi activity levels.",
  },
  {
    question: "Is MasterDEX non-custodial?",
    answer:
      "Yes, MasterDEX is completely non-custodial. You always maintain full control of your assets. We never hold your funds — you connect your wallet, and all transactions are executed directly on-chain with your approval. This means your private keys stay with you, and we can't access or freeze your assets. Every swap, trade, or interaction requires your explicit wallet signature, ensuring you have complete sovereignty over your digital assets. Security and user control are at the core of everything we build.",
  },
  {
    question: "What is Prep DEX?",
    answer:
      "Prep DEX is our upcoming advanced trading feature for professional traders. It will include enhanced charting tools, advanced order types, and professional-grade analytics. Designed for serious traders who need more than basic swap functionality, Prep DEX will offer limit orders, stop-loss orders, advanced technical indicators, and comprehensive market analysis tools. This feature is currently in development and will be available to users who want to take their DeFi trading to the next level. Stay tuned for updates on the launch timeline.",
  },
  {
    question: "How does AI-powered token discovery work?",
    answer:
      "Our AI-powered token discovery uses advanced machine learning algorithms to analyze market trends, liquidity patterns, and social signals across multiple blockchains. The system continuously scans thousands of tokens and pairs, identifying opportunities based on factors like volume growth, price momentum, liquidity depth, and community engagement. It then surfaces these opportunities to you with actionable insights, helping you discover promising tokens before they become mainstream. The AI learns from your trading patterns and preferences to provide increasingly personalized recommendations over time.",
  },
  {
    question: "Are there any fees for using MasterDEX?",
    answer:
      "MasterDEX charges a small protocol fee on swaps, which helps maintain and improve the platform. This fee is competitive with other DEX aggregators and is clearly displayed before you confirm any transaction. Additionally, you'll pay standard network gas fees for transactions on each blockchain, which vary depending on network congestion. We don't charge any hidden fees, subscription costs, or account maintenance fees. All fees are transparent and shown upfront, so you always know exactly what you're paying before you execute a trade.",
  },
];

function FAQ() {
  return (
    <section className="section section--alt">
      <div className="section__inner">
        <div className="section__header">
          <h2 className="section__heading">
            Frequently Asked <span className="section__heading-highlight">Questions</span>
          </h2>
          <p className="section__subheading">
            Everything you need to know about MasterDEX.
          </p>
        </div>

        <div className="faq__container">
          <Accordion type="single" collapsible className="faq__accordion">
            {faqs.map(function (faq, index) {
              return (
                <AccordionItem key={index} value={`item-${index}`} className="faq__item">
                  <AccordionTrigger className="faq__trigger">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="faq__content">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
