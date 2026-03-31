import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EventHub - Discover Community Events",
  description:
    "Browse and manage community events with powerful search filters, an admin panel, and responsive design.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Global navigation bar */}
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <a href="/" className="text-xl font-bold text-primary-700">
              EventHub
            </a>
            <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
              <a href="/events" className="hover:text-primary-600 transition-colors">
                Events
              </a>
              <a href="/admin" className="hover:text-primary-600 transition-colors">
                Admin
              </a>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>

        <footer className="border-t border-gray-200 bg-white mt-12">
          <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
            &copy; {new Date().getFullYear()} EventHub. Built with Next.js &amp; Tailwind CSS.
          </div>
        </footer>
      </body>
    </html>
  );
}
