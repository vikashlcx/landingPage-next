import React from "react";
import { Twitter, Github, MessageCircle } from "lucide-react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img
            src="/masterdex-text-logo.svg"
            alt="MasterDEX"
            height={24}
          />
        </div>

        <nav className="footer__nav">
          <a href="#">DEX Explorer</a>
          <a href="#">Portfolio</a>
          <a href="#">Swap</a>
          <a
            href="https://blog.masterdex.xyz/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Blog
          </a>
          <a href="#">Docs</a>
        </nav>

        <div className="footer__socials">
          <a href="#" className="footer__social" aria-label="Twitter">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="footer__social" aria-label="Telegram">
            <MessageCircle className="w-5 h-5" />
          </a>
          <a href="#" className="footer__social" aria-label="GitHub">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {year} MasterDEX. All rights reserved. Non-custodial. Decentralized.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

