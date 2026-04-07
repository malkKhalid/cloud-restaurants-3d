import type { Metadata } from "next";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Restaurant Management ME | Premium Digital Food Hub Dubai",
  description: "Innovative 3D-immersive food tech platform in Dubai. High-end cloud kitchen management, cyber-secure ecosystems, and leading food brands.",
  keywords: ["Cloud Restaurant", "Dubai Food Tech", "Cloud Kitchen Dubai", "Restaurant Management ME", "Food Hub"],
  icons: {
    icon: [
      { url: '/logo-cloud.png', sizes: '32x32', type: 'image/png' },
      { url: '/logo-cloud.png', sizes: '64x64', type: 'image/png' },
    ],
    apple: [
      { url: '/logo-cloud.png' },
    ],
  },
  openGraph: {
    title: "Cloud Restaurants ME",
    description: "The Future of Food in Dubai — Digital brands, global flavors, ultra-fast delivery.",
    url: "https://cloudrestaurant.me",
    siteName: "Cloud Restaurants ME",
    locale: "en_AE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" data-theme="dark" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@200;300;400;500;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
