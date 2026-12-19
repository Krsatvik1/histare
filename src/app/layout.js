import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Loader from "./components/loader";
import Navbar from "./components/navbar";
import TransitionProvider from "./components/TransitionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Histare",
  description: "Histare nurtures India\u2019s primitive and prospective expressions through cultural evolution.",
    icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        suppressHydrationWarning={true}
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Critical Inline Loader */}
        <div id="global-loader" role="status" aria-label="Loading">
          <img src="/loader.svg" alt="" width="64" height="64" className="loader-logo" />
        </div>
        <Loader />
        <TransitionProvider>
          <Navbar />
          <div id="page-root">{children}</div>
        </TransitionProvider>
      </body>
    </html>
  );
}
