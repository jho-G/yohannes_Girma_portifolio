import type { Metadata } from "next";
import "./globals.css";

import { CustomCursor } from "@/components/cursor/CustomCursor";
import { Loader } from "@/components/Loader/Loader";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

export const metadata: Metadata = {
  title: "Yohannes Girma | Full-Stack Developer",
  description:
    "Full-Stack Developer specialising in Django, REST APIs, and modern web applications. Currently building production software at TilaHealth.",
  openGraph: {
    title: "Yohannes Girma | Full-Stack Developer",
    description:
      "Full-Stack Developer specialising in Django, REST APIs, and modern web applications. Currently building production software at TilaHealth.",
    url: "https://yohannesgirma.dev",
    siteName: "Yohannes Girma",
    images: [
      {
        url: "/images/profile.jpg",
        width: 800,
        height: 800,
        alt: "Yohannes Girma",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yohannes Girma | Full-Stack Developer",
    description:
      "Full-Stack Developer specialising in Django, REST APIs, and modern web applications.",
    images: ["/images/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LenisProvider>
            <Loader />
            <CustomCursor />
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
