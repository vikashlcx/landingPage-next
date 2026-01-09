import React from "react";
import { Search, Compass, LayoutDashboard, ArrowLeftRight } from "lucide-react";

const stats = [
  { label: "Networks", value: "8" },
  { label: "DEX Protocols", value: "93" },
  { label: "Tokens", value: "2.3M+" },
  { label: "Pairs", value: "1M+" },
];

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__bg-orbit">
        <div className="hero__bg-orbit-gradient-large" />
        <div className="hero__bg-orbit-bottom" />
        <div className="hero__bg-orbit-grid" />
      </div>

      <div className="hero__stats-bar">
        <div className="hero__stats-inner">
          {stats.map(function (stat, index) {
            return (
              <div key={index} className="hero__stats-pill">
                <span className="hero__stats-label">{stat.label}:</span>
                <span className="hero__stats-value">{stat.value}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="hero__content">
        <div className="hero__logo-wrapper">
          <div className="hero__logo-glow" />
          <img
            src="/masterdex-logo.svg"
            alt="MasterDEX - All-in-One Gateway to Decentralized Trading"
            className="hero__logo"
          />
        </div>

        <p className="hero__subtitle">Everything DeFi. One Interface.</p>

        <div className="glass-card glass-card--search">
          <div className="hero__search-inner">
            <Search className="w-5 h-5" style={{ color: "hsl(0, 0%, 50%)" }} />
            <input
              type="text"
              placeholder="Search tokens, pairs, or paste addresses..."
              className="hero__search-input"
            />
            <span className="hero__search-kbd">/</span>
          </div>
        </div>

        <div className="hero__actions">
          <button className="mdex-button">
            <Compass className="w-5 h-5" style={{ color: "hsl(263, 90%, 58%)" }} />
            <div>
              <span>DEX Explorer</span>
              <span className="hero__button-caption">Discover</span>
            </div>
          </button>
          <button className="mdex-button">
            <LayoutDashboard className="w-5 h-5" style={{ color: "hsl(263, 90%, 58%)" }} />
            <div>
              <span>Portfolio</span>
              <span className="hero__button-caption">Monitor</span>
            </div>
          </button>
          <button className="mdex-button">
            <ArrowLeftRight className="w-5 h-5" style={{ color: "hsl(263, 90%, 58%)" }} />
            <div>
              <span>Swap</span>
              <span className="hero__button-caption">Trade</span>
            </div>
          </button>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <div className="hero__scroll-shell">
          <div className="hero__scroll-dot" />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

