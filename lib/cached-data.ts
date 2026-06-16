import { unstable_cache } from "next/cache";
import fetcher from "@/lib/fetcher";
import { Country, Currency, DefaultResponse, Language, Paginate, Setting } from "@/types/global";
import { parseSettings } from "@/utils/parse-settings";
import { buildUrlQueryParams } from "@/utils/build-url-query-params";

const REVALIDATE_SECONDS = 300;

export const getCachedSettings = unstable_cache(
  async () => {
    const response = await fetcher<DefaultResponse<Setting[]>>("v1/rest/settings", {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    return parseSettings(response?.data);
  },
  ["app-settings"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getCachedSettingsRaw = unstable_cache(
  async () => {
    const response = await fetcher<DefaultResponse<Setting[]>>("v1/rest/settings", {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    return response?.data;
  },
  ["app-settings-raw"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getCachedLanguages = unstable_cache(
  async () => {
    const response = await fetcher<DefaultResponse<Language[]>>("v1/rest/languages/active", {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    return response?.data;
  },
  ["app-languages"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getCachedCurrencies = unstable_cache(
  async () => {
    const response = await fetcher<DefaultResponse<Currency[]>>("v1/rest/currencies/active", {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    return response?.data;
  },
  ["app-currencies"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getCachedTranslations = (locale: string) =>
  unstable_cache(
    async () => {
      const response = await fetcher<DefaultResponse<Record<string, string>>>(
        `v1/rest/translations/paginate?lang=${locale}`,
        { next: { revalidate: REVALIDATE_SECONDS } }
      );
      return response?.data ?? {};
    },
    ["app-translations", locale],
    { revalidate: REVALIDATE_SECONDS }
  )();

export const getCachedCountries = (countryId?: string) =>
  unstable_cache(
    async () => {
      const response = await fetcher<Paginate<Country>>(
        buildUrlQueryParams("v1/rest/countries", { has_price: true, country_id: countryId })
      );
      return response?.data;
    },
    ["app-countries", countryId ?? "default"],
    { revalidate: REVALIDATE_SECONDS }
  )();
