import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { ThemeProvider } from "next-themes";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

const geistSans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jimmy's Bachelor Trip",
  description: "Milwaukee itinerary and party game",
  // Keep the site out of search results
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <header className="flex h-14 shrink-0 items-center gap-4 border-b px-4">
            <Link href="/" className="font-semibold">Bachelor Trip</Link>
            <nav className="flex gap-4 text-sm text-muted-foreground">
              <Link href="/itinerary" className="hover:text-foreground">Itinerary</Link>
              <Link href="/questions" className="hover:text-foreground">Questions</Link>
            </nav>
            <div className="ml-auto"><ThemeToggle /></div>
          </header>
          <main className="flex flex-1 flex-col">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
