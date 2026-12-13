import { Suspense } from "react";
import type { Profile } from "../../content/index.ts";
import { Lanyard } from "../../react-bits/index.ts";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <div className="hero4">
      <div className="hero4-copy enter">
        <h1 className="h1-3">
          Hi, I'm Borworn. I <span className="pill-word">build</span> web apps and REST APIs.
        </h1>
        <p className="hero-facts">Third-year IT student at KMUTT · Looking for a fullstack or backend internship in 2027</p>
        <p className="lede3">
          An information technology student on the Full-Stack track who builds web apps and REST APIs with React, Node.js/Express, and MySQL, and deploys with Docker. Co-founded <strong>Khonnai</strong>, a stock and billing app for small SMEs, shaped by problems validated with a real shop.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary pill-cta" href={profile.resumeHref} target="_blank" rel="noreferrer">
            Resume ↗
          </a>
          <a className="btn btn-gray pill-cta" href="#projects">
            See projects
          </a>
        </div>
      </div>
      <div className="hero4-card">
        <Suspense fallback={null}>
          <Lanyard frontImage="/hero/card-front-photo.webp" cardColor="#f6f5f4" strapColor="#f64932" size={0.6} strapLength={0.42} finish="glossy" metal="silver" intro />
        </Suspense>
      </div>
    </div>
  );
}
