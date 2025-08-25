import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import type { ReactNode } from "react";
import '../globals.css';

// استيراد ملفات الترجمة من داخل src
import en from "@/messages/en.json";
import ar from "@/messages/ar.json";

const messagesMap: Record<string, unknown> = { en, ar };

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // ننتظر الباراميتر (لأن params صارت Promise في Next.js 15)
  const { locale } = await params;

  // التحقق من أن اللغة صحيحة
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // تحميل الرسائل حسب اللغة أو افتراضي EN
  const messages = messagesMap[locale] || en;

  return (
    <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    </div>
  );
}
