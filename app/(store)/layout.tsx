import React from "react";
import { cookies } from "next/headers";
import dynamic from "next/dynamic";
import { Header } from "./components/header";
import { getCachedSettingsRaw } from "@/lib/cached-data";

const PushNotification = dynamic(() =>
  import("@/components/push-notification").then((component) => ({
    default: component.PushNotification,
  }))
);

const StoreLayout = async ({
  children,
  detail,
}: {
  children: React.ReactNode;
  detail: React.ReactNode;
}) => {
  const settings = await getCachedSettingsRaw();
  const isAuthenticated = cookies().has("token");
  return (
    <>
      <Header settings={settings} />
      {detail}
      {children}
      {isAuthenticated && <PushNotification />}
    </>
  );
};

export default StoreLayout;
