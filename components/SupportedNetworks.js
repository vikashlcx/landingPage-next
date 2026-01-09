import React from "react";

const networks = [
  {
    name: "Ethereum",
    logo: "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png",
  },
  {
    name: "Base",
    logo: "https://avatars.githubusercontent.com/u/108554348?s=200&v=4",
  },
  {
    name: "Polygon",
    logo: "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/polygon/info/logo.png",
  },
  {
    name: "Optimism",
    logo: "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/optimism/info/logo.png",
  },
  {
    name: "Avalanche",
    logo: "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/avalanchec/info/logo.png",
  },
  {
    name: "Arbitrum",
    logo: "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/arbitrum/info/logo.png",
  },
  {
    name: "BNB Chain",
    logo: "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/binance/info/logo.png",
  },
  {
    name: "Blast",
    logo: "https://assets.coingecko.com/coins/images/35494/standard/blast.jpeg",
  },
];

function SupportedNetworks() {
  return (
    <section className="section section--alt">
      <div className="section__inner">
        <div className="section__header">
          <h2 className="section__heading">
            Supported <span className="section__heading-highlight">Networks</span>
          </h2>
          <p className="section__subheading">
            Expanding across the most active DeFi ecosystems.
          </p>
        </div>

        <div className="networks__container">
          {networks.map(function (network, index) {
            return (
              <div key={index} className="glass-card networks__card">
                <div className="networks__logo-wrapper">
                  <img
                    src={network.logo}
                    alt={`${network.name} logo`}
                    className="networks__logo"
                  />
                </div>
                <span className="networks__name">{network.name}</span>
              </div>
            );
          })}
        </div>

        <p className="networks__footer-text">
          More networks coming soon — building the ultimate multichain hub.
        </p>
      </div>
    </section>
  );
}

export default SupportedNetworks;
