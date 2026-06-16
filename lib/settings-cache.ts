import fetcher from "@/lib/fetcher";
import { DefaultResponse, Setting } from "@/types/global";
import { parseSettings } from "@/utils/parse-settings";

const CACHE_TTL_MS = 60_000;

let cachedSettings: { data: Record<string, string>; expiresAt: number } | null = null;

export const getMiddlewareSettings = async (): Promise<Record<string, string>> => {
  if (process.env.NEXT_PUBLIC_UI_TYPE) {
    return { ui_type: process.env.NEXT_PUBLIC_UI_TYPE };
  }

  if (cachedSettings && Date.now() < cachedSettings.expiresAt) {
    return cachedSettings.data;
  }

  try {
    const settings = await fetcher<DefaultResponse<Setting[]>>("v1/rest/settings", {
      next: { revalidate: 60 },
    });
    const parsed = parseSettings(settings?.data);
    cachedSettings = { data: parsed, expiresAt: Date.now() + CACHE_TTL_MS };
    return parsed;
  } catch {
    return cachedSettings?.data ?? {};
  }
};
