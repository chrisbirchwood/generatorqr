"use client";

import { useI18n } from "../i18n";

export default function CookieNotice() {
  const { t } = useI18n();
  return <p className="mb-3">{t("cookie.text")}</p>;
}
