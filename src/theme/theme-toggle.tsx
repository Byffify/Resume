import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider.tsx";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const target = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(target)}
      aria-label={`Switch to ${target} theme`}
      className="relative inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
    >
      <Sun aria-hidden="true" className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90 motion-reduce:rotate-0 motion-reduce:transition-none" />
      <Moon aria-hidden="true" className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0 motion-reduce:rotate-0 motion-reduce:transition-none" />
    </button>
  );
}
