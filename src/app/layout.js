import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata = {
  title: "Singer",
  description: "Singer homepage",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.className} ${geistSans.variable} ${geistMono.variable}`}>
        {/* Simple navigation */}
        <nav style={{ textAlign: "center", padding: "20px 0" }}>
          <Link href="/" style={{ margin: "0 15px" }}>Home</Link>
          <Link href="/about" style={{ margin: "0 15px" }}>About</Link>
        </nav>

        {/* Page content */}
        {children}
      </body>
    </html>
  );
}
