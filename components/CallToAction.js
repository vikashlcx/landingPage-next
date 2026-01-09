import React from "react";
import { Wallet, ArrowRight, Users } from "lucide-react";

function CallToAction() {
  return (
    <section className="section cta-section">
      <div className="cta__background">
        <div className="section__orb section__orb--top-right" />
        <div className="section__orb section__orb--bottom-left" />
        <div className="cta__gradient-overlay" />
      </div>

      <div className="section__inner">
        <div className="glass-card cta__card">
          <div className="cta__content">
            <h2 className="section__heading cta__heading">
              Start Trading on{" "}
              <span className="section__heading-highlight">MasterDEX</span>
            </h2>
            <p className="section__subheading cta__subheading">
              Join thousands of traders discovering, analyzing, and swapping
              across the decentralized ecosystem. Experience the future of DeFi trading today.
            </p>

            <div className="section__actions cta__actions">
              <button className="mdex-button-filled cta__primary-button">
                <Wallet className="w-5 h-5" />
                <span>Connect Wallet</span>
              </button>
              <button className="mdex-button cta__secondary-button">
                <span>Trade Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="mdex-button cta__secondary-button">
                <Users className="w-5 h-5" />
                <span>Join Community</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;

