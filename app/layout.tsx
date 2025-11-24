import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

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
  title: "JSON Schema Forge – Generate JSON Schema, TS Types & Pydantic Models",
  description:
    "A powerful developer tool that converts JSON samples into JSON Schema, TypeScript interfaces, and Python Pydantic models.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "JSON Schema Forge",
    description:
      "Convert JSON into JSON Schema, TypeScript types, and Python Pydantic models instantly.",
    url: "https://json-schema-forge.vercel.app",
    siteName: "JSON Schema Forge",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "JSON Schema Forge – Open Graph Image",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JSON Schema Forge",
    description:
      "Convert JSON into JSON Schema, TypeScript types, and Python Pydantic models instantly.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          geistSans.variable,
          geistMono.variable,
        )}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
