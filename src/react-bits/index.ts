import { lazy } from "react";

export { default as AnimatedContent } from "./AnimatedContent.tsx";
export type { AnimatedContentProps } from "./AnimatedContent.tsx";
export type { LanyardProps } from "./Lanyard.tsx";

export const Lanyard = lazy(() => import("./Lanyard.tsx"));
