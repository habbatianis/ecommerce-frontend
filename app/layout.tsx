import "./globals.css";
import "swiper/css";
import "remixicon/fonts/remixicon.css";
import { Inter } from "next/font/google";
import { Metadata } from "next";
import { cookies } from "next/headers";
import React from "react";
import clsx from "clsx";
import ThemeProvider from "./theme-provider";
import GlobalProvider from "./global-provider";
import QueryClientProvider from "./query-provider";
import {
  getCachedCountries,
  getCachedCurrencies,
  getCachedLanguages,
  getCachedSettings,
  getCachedTranslations,
} from "@/lib/cached-data";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const generateMetadata = async (): Promise<Metadata> => {
  const parsedSettings = await getCachedSettings();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_WEBSITE_URL),
    title: {
      template: `%s | ${parsedSettings.title}`,
      default: parsedSettings.title,
    },
    icons: parsedSettings.favicon,
    description: "E-commerce marketplace",
    openGraph: {
      images: [
        {
          url: parsedSettings.logo,
          width: 200,
          height: 200,
        },
      ],
      title: parsedSettings.title,
      description: "E-commerce marketplace",
      siteName: parsedSettings.title,
    },
  };
};

export default async ({ children }: { children: React.ReactNode }) => {
  const cookieCountryId = cookies().get("country_id")?.value;
  const selectedLocale = cookies().get("lang")?.value;
  const selectedDirection = cookies().get("dir")?.value;

  const [languages, currencies, parsedSettings, countries] = await Promise.all([
    getCachedLanguages(),
    getCachedCurrencies(),
    getCachedSettings(),
    getCachedCountries(cookieCountryId),
  ]);

  const defaultLanguage = languages?.find((lang) => Boolean(lang.default));
  const locale = selectedLocale || defaultLanguage?.locale || "en";
  const translations = await getCachedTranslations(locale);
  const settings = { ...parsedSettings };
  if (process.env.NEXT_PUBLIC_UI_TYPE) {
    settings.ui_type = process.env.NEXT_PUBLIC_UI_TYPE;
  }
  const defaultCountry = countries?.[0];

  const css = `
    :root {
       --primary: ${settings?.ui_type === "4" ? "#FE7200" : "#E34F26"} 
    }
`;

  return (
    <html
      lang={selectedLocale || defaultLanguage?.locale || "en"}
      dir={selectedDirection || (defaultLanguage?.backward ? "rtl" : "ltr")}
    >
      <head>
        <style>{css}</style>
      </head>
      <body
        className={clsx(
          inter.className,
          "dark:bg-darkBg",
          settings?.ui_type === "3" && "bg-gray-segment",
          settings?.ui_type === "4" && "bg-gray-float"
        )}
      >
        <GlobalProvider
          languages={languages}
          currencies={currencies}
          settings={settings}
          defaultCountry={defaultCountry}
          translations={translations}
        >
          <ThemeProvider attribute="class" defaultTheme="light">
            <QueryClientProvider>{children}</QueryClientProvider>
          </ThemeProvider>
        </GlobalProvider>
        <div id="portal" />
      </body>
    </html>
  );
};
