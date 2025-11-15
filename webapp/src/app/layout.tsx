import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "مركز بحث Amazon KDP",
  description:
    "منصة عربية تركز على جمع الموارد والأدوات والاستراتيجيات العملية للنجاح في النشر عبر Amazon Kindle Direct Publishing.",
  openGraph: {
    title: "مركز بحث Amazon KDP",
    description:
      "استكشف أفضل الأدوات والدروس لزيادة مبيعاتك على Amazon KDP باللغة العربية.",
    type: "website",
    locale: "ar_AE",
    siteName: "Amazon KDP Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "مركز بحث Amazon KDP",
    description:
      "أدوات عملية، دروس، وخطط تسويق مخصصة للناشرين العرب على Amazon KDP.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
