import type { Theme, ThemePreference } from "@/types/theme.type";

export const themes: Record<Theme, string> = {
  arctic: "Arctic",
  midnight: "Midnight",
  frost: "Frost",
};

export function resolveTheme(
  preference: ThemePreference,
  systemIsDark: boolean,
): Theme {
  if (preference === "system") {
    return systemIsDark ? "midnight" : "arctic";
  }

  return preference;
}
