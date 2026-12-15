import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/utils/useTheme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:border-gold hover:text-gold-ink"
    >
      {theme === "dark" ? <Sun className="h-4.5 w-4.5" aria-hidden /> : <Moon className="h-4.5 w-4.5" aria-hidden />}
    </button>
  );
}
