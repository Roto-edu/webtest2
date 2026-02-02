import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PageTransition } from "@/components/PageTransition";
import { ThemeToggle } from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "山田太郎 | ポートフォリオ",
  description: "教師・山田太郎の自己紹介ポートフォリオサイト",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.className} antialiased transition-colors duration-300`}>
        <PageTransition>
          <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800">
            <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
              <span className="font-bold text-lg tracking-tight">Taro Yamada</span>
              <ThemeToggle />
            </div>
          </header>
          <main className="pt-16 min-h-screen">
            {children}
          </main>
        </PageTransition>
      </body>
    </html>
  );
}

