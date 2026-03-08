import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description =
  "Experience the perfect blend of high-altitude beans and artisanal brewing in a serene, airy atmosphere.";

export const metadata: Metadata = {
  title: "Jevernal Coffee | Your Home in the Sky",
  description,
  icons: {
    icon: "/image.png",
  },
  openGraph: {
    title: "Jevernal Coffee | Your Home in the Sky",
    description,
    url: siteUrl,
    siteName: "Jevernal Coffee",
    images: [
      {
        url: `${siteUrl}/PHOTO-2026-03-07-17-32-21.png`,
        width: 1200,
        height: 630,
      },
    ],
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jevernal Coffee | Your Home in the Sky",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${raleway.variable} font-sans antialiased bg-[#f8f7f6] text-slate-900 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
