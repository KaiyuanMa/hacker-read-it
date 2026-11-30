import type { Metadata, Viewport } from "next";
import Nav from "./Nav";
import ServiceWorker from "./ServiceWorker";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  // Lets pages give relative og:url / canonical paths. Netlify sets URL to
  // the site's main address.
  metadataBase: new URL(
    process.env.URL ?? "https://hacker-read-it.netlify.app"
  ),
  title: "Hackers Read It",
  description: "A Reddit-style Hacker News reader",
  // Plain files in public/ rather than app/apple-icon.png etc.: Netlify kept
  // serving the old app/apple-icon.png after it changed. Give a changed icon a
  // new file name (-v3, ...) so no cache, service worker or phone can hand
  // back the old picture under the same address.
  icons: {
    icon: [
      { url: "/icons/icon-v2.svg", type: "image/svg+xml" },
      { url: "/icons/icon-32-v2.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon-v2.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "Read It",
    statusBarStyle: "black",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d1114",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="text-text-primary max-w-[1000px] mx-auto px-3 sm:px-5"
    >
      <body className={`${inter.className} bg-surface-primary relative`}>
        <Nav />
        <main className="pt-2">{children}</main>
        <ServiceWorker />
      </body>
    </html>
  );
}
