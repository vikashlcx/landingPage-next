import React from "react";
import {
  Sparkles,
  ArrowLeftRight,
  Compass,
  LayoutDashboard,
  Newspaper,
  Gift,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Insights",
    description: "Smart analysis and trend predictions for informed trading",
  },
  {
    icon: ArrowLeftRight,
    title: "Multichain Swap",
    description: "Optimized trades across blockchains with best-rate routing",
  },
  {
    icon: Compass,
    title: "DEX Explorer",
    description: "Discover tokens and pools across all supported networks",
  },
  {
    icon: LayoutDashboard,
    title: "Portfolio Dashboard",
    description: "Real-time tracking and analytics for all your positions",
  },
  {
    icon: Newspaper,
    title: "Cryptomeme",
    description: "Curated DeFi news aggregator for market movements",
  },
  {
    icon: Gift,
    title: "Reward Hub",
    description: "Earn rewards through engagement and trading activity",
  },
  {
    icon: Rocket,
    title: "Prep DEX",
    description: "Advanced trading features for professionals",
    comingSoon: true,
  },
];

function ProductCapabilities() {
  return (
    <section className="section">
      <div className="section__inner">
        <div className="section__header">
          <h2 className="section__heading">
            All-in-One <span className="section__heading-highlight">Toolkit</span>
          </h2>
          <p className="section__subheading">
            Everything you need to discover, analyze, and trade in DeFi.
          </p>
        </div>

        <div className="capabilities__grid">
          {features.map(function (feature, index) {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="glass-card capabilities__card">
                {feature.comingSoon && (
                  <div className="capabilities__badge">Soon</div>
                )}
                <div className="feature-icon">
                  <IconComponent className="feature-icon__svg" />
                </div>
                <h3 className="capabilities__title">{feature.title}</h3>
                <p className="capabilities__text">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProductCapabilities;
