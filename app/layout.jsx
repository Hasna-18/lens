'use client';
import React from 'react';
import { usePathname } from 'next/navigation';
import '../src/style.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ToastProvider } from '../components/Toast';
import PageTransitionProvider from '../components/PageTransitionProvider';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <html lang="en" data-theme={isAdminRoute ? "light" : "light"} className={isAdminRoute ? "light" : "light"} suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>LEnSE • Centre for Learning Engineering & Sustainability Education | University of Kerala</title>
        <meta
          name="description"
          content="LEnSE (Centre for Learning Engineering and Sustainability Education) - University of Kerala. Promoting innovative, inclusive, and sustainable approaches to STEM education."
        />
        <link rel="icon" type="image/png" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500;1,6..72,600;1,6..72,700&family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function() {
              try {
                var theme = localStorage.getItem('clese-theme');
                var isDark = theme ? theme === 'dark' : false;
                if (isDark) {
                  document.documentElement.classList.add('dark');
                  document.documentElement.setAttribute('data-theme', 'dark');
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              } catch (e) {}
            })()`,
          }}
        />
      </head>
      <body suppressHydrationWarning className={isAdminRoute ? "bg-[#eaf6f9] text-slate-900 min-h-screen antialiased selection:bg-[#009ab1]/25 selection:text-[#009ab1] transition-colors duration-300" : "bg-[#FAF7F2] text-[#1A202C] min-h-screen antialiased selection:bg-[#0F1E36]/20 selection:text-[#0F1E36] transition-colors duration-300"}>
        <ToastProvider>
          <PageTransitionProvider>
            <div id="app" className={isAdminRoute ? "relative min-h-screen flex flex-col justify-between bg-[#eaf6f9] text-slate-900" : "relative min-h-screen flex flex-col justify-between bg-[#FAF7F2] text-[#1A202C] transition-colors duration-300"}>
              {/* Top Navigation - Suppressed on admin routes */}
              {!isAdminRoute && <Navbar />}

              {/* Page Content */}
              <main className="main-content-wrapper flex-grow">
                {children}
              </main>

              {/* Global Footer - Suppressed on admin routes */}
              {!isAdminRoute && <Footer />}
            </div>
          </PageTransitionProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
