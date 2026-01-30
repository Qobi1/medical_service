import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin", "cyrillic"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Центр Выкупа Лекарств | Официальный выкуп лекарств по России',
  description: 'Официально выкупаем неиспользованные лекарства по всей России. Безопасная утилизация медикаментов в Москве и регионах. Справедливые цены, быстрая доставка.',
  keywords: ['выкуп лекарств', 'утилизация лекарств', 'Москва', 'Россия', 'фармацевтические отходы'],
  generator: 'v0.app',
  openGraph: {
    title: 'Центр Выкупа Лекарств | Официальный выкуп по России',
    description: 'Официально выкупаем неиспользованные лекарства с гарантией безопасности и справедливыми ценами',
    type: 'website',
    url: 'https://vykup-lekarstv.ru',
    siteName: 'Центр Выкупа Лекарств',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    themeColor: [
      { media: '(prefers-color-scheme: light)', color: '#ffffff' },
      { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
