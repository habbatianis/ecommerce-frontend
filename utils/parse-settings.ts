import { Setting } from "@/types/global";

export const parseSettings = (settings: Setting[]): Record<string, string> => {
  const parsed = Object.assign(
    {},
    ...settings.map((setting) => ({ [setting.key]: setting.value }))
  );

  if (process.env.NEXT_PUBLIC_PROJECT_NAME) {
    parsed.title = process.env.NEXT_PUBLIC_PROJECT_NAME;
  }

  return parsed;
};
