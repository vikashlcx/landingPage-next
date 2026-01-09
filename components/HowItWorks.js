import React from "react";
import { Wallet, Search, Sparkles, BarChart3, ArrowLeftRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Wallet,
    title: "Connect Wallet",
    description: "Link your non-custodial wallet securely. You maintain full control.",
  },
  {
    number: "02",
    icon: Search,
    title: "Discover Tokens",
    description: "AI-powered search finds trending tokens and hidden opportunities.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "AI Insights",
    description: "Get intelligent suggestions and trend analysis for trading.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Track Portfolio",
    description: "Monitor your multichain portfolio with real-time metrics.",
  },
  {
    number: "05",
    icon: ArrowLeftRight,
    title: "Swap Chains",
    description: "Execute optimized swaps with best-rate routing.",
  },
];

function HowItWorks() {
  return (
    <section className="section section--alt">
      <div className="section__inner">
        <div className="section__header">
          <h2 className="section__heading">
            How <span className="section__heading-highlight">It Works</span>
          </h2>
          <p className="section__subheading">
            From wallet connection to cross-chain trading — five simple steps.
          </p>
        </div>

        <div className="howitworks__container">
          <div className="howitworks__line" />
          <div className="howitworks__grid">
            {steps.map(function (step, index) {
              const IconComponent = step.icon;
              return (
                <div key={index} className="howitworks__step">
                  <div className="glass-card howitworks__step-card">
                    <div className="step-number">{step.number}</div>
                    <div className="feature-icon">
                      <IconComponent className="feature-icon__svg" />
                    </div>
                    <h3 className="howitworks__step-title">{step.title}</h3>
                    <p className="howitworks__step-text">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
