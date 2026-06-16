import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";
import I18NextChainedBackend from "i18next-chained-backend";
import { DefaultResponse } from "@/types/global";
import { getCookie } from "cookies-next";
import fetcher from "./fetcher";

const fallbackTranslations: Record<string, string> = {
  "sign.in": "Sign in",
  "dont.have.account": "Don't have an account?",
  "have.account": "Already have an account?",
  "login": "Login",
  "not.found": "Not found",
  "error.message": "Something went wrong",
  "error.description": "An unexpected error occurred. Please try again.",
};

export const loadTranslations = async (locale: string): Promise<Record<string, string>> => {
  const response = await fetcher<DefaultResponse<Record<string, string>>>(
    `v1/rest/translations/paginate?lang=${locale}`,
    {
      headers: { "Access-Control-Allow-Origin": "*" },
    }
  ).catch(() => undefined);

  return {
    ...fallbackTranslations,
    ...response?.data,
  };
};

export const applyTranslations = (locale: string, resources: Record<string, string>) => {
  if (!i18n.isInitialized) {
    return;
  }

  i18n.addResourceBundle(locale, "translation", resources, true, true);
  i18n.changeLanguage(locale);
};

if (!i18n.isInitialized) {
  i18n
    .use(I18NextChainedBackend)
    .use(initReactI18next)
    .init({
      debug: false,
      ns: "translation",
      keySeparator: false,
      nsSeparator: ":",
      fallbackLng: getCookie("lang")?.toString() || "en",
      defaultNS: "translation",
      react: {
        useSuspense: false,
      },
      backend: {
        backends: [HttpBackend],
        backendOptions: [
          {
            loadPath: "{{lng}}|{{ns}}",
            request: (_options: unknown, url: string, _payload: unknown, callback: (err: null, res: { data: Record<string, string>; status: number }) => void) => {
              try {
                const [lng] = url.split("|");
                loadTranslations(lng).then((response) => {
                  callback(null, {
                    data: response,
                    status: 200,
                  });
                });
              } catch {
                callback(null, {
                  data: fallbackTranslations,
                  status: 200,
                });
              }
            },
          },
        ],
      },
    });
}

export default i18n;
