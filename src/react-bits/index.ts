import { lazy } from "react";

export type { LanyardProps } from "./Lanyard.tsx";

export const Lanyard = lazy(() => import("./Lanyard.tsx"));
