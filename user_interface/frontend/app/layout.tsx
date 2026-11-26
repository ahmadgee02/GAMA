import React from 'react';
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { StoreProvider } from "./StoreProvider";
import './styles/globals.css';
import { Toaster } from 'react-hot-toast';

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GAMA",
  description: "Build and test game-theory agents by autoformalizing natural-language descriptions into Prolog.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" className={`${geistMono.variable} overflow-x-clip`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap" rel="stylesheet" />
      </head>
      <body className="overflow-x-clip">
        <StoreProvider>
          {children}
        </StoreProvider>
        <Toaster
          position='top-right'
          toastOptions={{
            duration: 5000,
            style: {
              fontSize: '1rem',
              fontWeight: 500,
              padding: '16px 20px',
              minWidth: '380px',
              maxWidth: '560px',
              borderRadius: 'var(--radius-card)',
              background: 'var(--color-cotton)',
              color: 'var(--color-ink)',
              border: '1px solid var(--color-rule-2)',
              boxShadow: '0 12px 32px -12px oklch(var(--shade) / 0.4)',
            },
          }}
        />
      </body>
    </html>
  );
}
