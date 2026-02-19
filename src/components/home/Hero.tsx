import React from "react";
import { Link } from "wouter";

import Untitled_design__2_ from "@assets/Untitled design (2).png";

export default function Hero() {
  const shopUrl = import.meta.env.VITE_MOSAIC_GREEN_URL || "https://mosaic.green/";

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <img src={Untitled_design__2_} className="hero__logo" alt="Cre8 Balance logo" />
        <p className="hero__kicker">Dispensary • Wellness • Lifestyle</p>
        <p className="hero__subtitle">
          Education-first dispensary guiding you to better sleep, calmer days, and balanced living.
        </p>
        <div className="hero__ctas">
          <a 
            href={shopUrl} 
            target="_blank" 
            rel="noopener"
            className="btn btn--primary"
            aria-label="Shop cannabis products at Mosaic Green"
            data-testid="button-hero-shop"
          >
            Shop Now
          </a>
          <Link href="/benefits" className="btn btn--ghost">Explore Benefits</Link>
        </div>
      </div>
    </section>
  );
}