import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { AppGate } from "@/components/AppGate";
import { NameGate } from "@/components/NameGate";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Year 8 Geography Lab", template: "%s · Year 8 Geography Lab" },
  description: "Learn, practise and master Year 8 geography — problem-first lessons, auto-marked practice, skill drills, a daily mixed set and a parent dashboard.",
  applicationName: "Geography Lab",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Geography Lab" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0e7490" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1020" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Apply a saved theme before paint (no flash).
const themeScript = `try{var t=localStorage.getItem("y8m2:theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={nunito.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ErrorBoundary>
          <NameGate app="Year8geography">
            <StoreProvider>
              <AppGate>{children}</AppGate>
            </StoreProvider>
          </NameGate>
        </ErrorBoundary>
      </body>
    </html>
  );
}
