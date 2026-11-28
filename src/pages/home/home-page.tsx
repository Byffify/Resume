import type { Portfolio } from "../../content/index.ts";
import { Hero } from "./hero.tsx";
import { HomeFeed } from "./home-feed.tsx";

export function HomePage({ portfolio }: { portfolio: Portfolio }) {
  return (
    <div className="mx-auto flex max-w-[1080px] flex-col gap-16 px-4 pt-24 pb-24 md:gap-20 md:px-6">
      <Hero profile={portfolio.profile} />
      <HomeFeed portfolio={portfolio} />
    </div>
  );
}
