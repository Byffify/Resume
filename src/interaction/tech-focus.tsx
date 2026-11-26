import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from "react";
import type { TechName } from "../content/index.ts";

export type TechFocus = { tech: TechName; pinned: boolean } | null;

type FocusAction =
  | { type: "preview"; tech: TechName }
  | { type: "endPreview"; tech: TechName }
  | { type: "togglePin"; tech: TechName }
  | { type: "pin"; tech: TechName }
  | { type: "clear" };

function reduceFocus(focus: TechFocus, action: FocusAction): TechFocus {
  switch (action.type) {
    case "preview":
      return focus?.pinned ? focus : { tech: action.tech, pinned: false };
    case "endPreview":
      return focus && !focus.pinned && focus.tech === action.tech ? null : focus;
    case "togglePin":
      return focus?.pinned && focus.tech === action.tech ? null : { tech: action.tech, pinned: true };
    case "pin":
      return { tech: action.tech, pinned: true };
    case "clear":
      return null;
  }
}

interface TechFocusValue {
  focus: TechFocus;
  preview: (tech: TechName) => void;
  endPreview: (tech: TechName) => void;
  togglePin: (tech: TechName) => void;
  pin: (tech: TechName) => void;
  clear: () => void;
}

const TechFocusContext = createContext<TechFocusValue | null>(null);

export function TechFocusProvider({ children }: { children: ReactNode }) {
  const [focus, dispatch] = useReducer(reduceFocus, null);
  const pinned = focus?.pinned ?? false;

  useEffect(() => {
    if (!pinned) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dispatch({ type: "clear" });
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pinned]);

  const value = useMemo<TechFocusValue>(
    () => ({
      focus,
      preview: (tech) => dispatch({ type: "preview", tech }),
      endPreview: (tech) => dispatch({ type: "endPreview", tech }),
      togglePin: (tech) => dispatch({ type: "togglePin", tech }),
      pin: (tech) => dispatch({ type: "pin", tech }),
      clear: () => dispatch({ type: "clear" }),
    }),
    [focus],
  );

  return <TechFocusContext value={value}>{children}</TechFocusContext>;
}

export function useTechFocus(): TechFocusValue {
  const value = useContext(TechFocusContext);
  if (!value) throw new Error("useTechFocus needs a TechFocusProvider");
  return value;
}
