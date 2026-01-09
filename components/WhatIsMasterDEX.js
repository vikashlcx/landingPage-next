import React from "react";
import { Layers, Search, PieChart } from "lucide-react";

const problems = [
  {
    icon: Layers,
    title: "Fragmented Liquidity",
    problem: "Liquidity scattered across chains makes trading inefficient",
    solution: "Unified multichain access with optimized routing",
  },
  {
    icon: Search,
    title: "Manual Discovery",
    problem: "Finding new tokens and pairs requires endless searching",
    solution: "AI-powered discovery surfaces opportunities automatically",
  },
  {
    icon: PieChart,
    title: "Scattered Portfolios",
    problem: "Tracking assets across wallets and chains is exhausting",
    solution: "One dashboard to monitor everything in real-time",
  },
];

function WhatIsMasterDEX() {
  return (
    <section className="section">
      <div className="section__inner">
        <div className="section__header">
          <h2 className="section__heading">
            What is <span className="section__heading-highlight">MasterDEX</span>?
          </h2>
          <p className="section__subheading">
            A multi-chain, AI-powered DEX platform for token discovery, crypto swaps, and DEX exploration across multiple blockchains. From portfolio dashboard to Perp DEX and CryptoMemes, all under one roof.
          </p>
        </div>

        <div className="whatis__grid">
          <div className="glass-card whatis__feature-card">
            <div className="whatis__card-gradient" />
            <div className="whatis__card-content">
              <h3 className="whatis__card-title">Built for DeFi Traders</h3>
              <p className="whatis__card-text">
                Whether you're an active trader hunting the next gem or a long-term investor —
                MasterDEX gives you the tools to navigate the decentralized ecosystem with confidence.
              </p>
            </div>
          </div>
          <div className="glass-card whatis__feature-card">
            <div className="whatis__card-gradient" />
            <div className="whatis__card-content">
              <h3 className="whatis__card-title">All-in-One Command Center</h3>
              <p className="whatis__card-text">
                Stop juggling multiple platforms. Get AI-driven insights, track your entire portfolio,
                and execute trades across chains — without leaving the platform.
              </p>
            </div>
          </div>
        </div>

        <h3 className="whatis__problems-title">Problems We Solve</h3>
        <div className="whatis__problems-grid">
          {problems.map(function (item, index) {
            const IconComponent = item.icon;
            return (
              <div key={index} className="glass-card whatis__problem-card">
                <div className="feature-icon">
                  <IconComponent className="feature-icon__svg" />
                </div>
                <h4 className="whatis__problem-title">{item.title}</h4>
                <p className="whatis__problem-text">
                  <span className="whatis__problem-label">Problem:</span> {item.problem}
                </p>
                <p className="whatis__problem-text">
                  <span className="whatis__solution-label">Solution:</span> {item.solution}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhatIsMasterDEX;
