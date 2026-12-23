import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { ThemeScript } from '@/components/shell/ThemeScript'
import { SystemThemeSync } from '@/components/shell/SystemThemeSync'
import { AuthGate } from '@/components/shell/AuthGate'
import { QueryProvider } from '@/components/providers/QueryProvider'
import { Toaster } from '@/components/ui/Toaster'

/** Body and controls. */
const barlow = localFont({
  src: [
    { path: './fonts/barlow-regular.ttf', weight: '400' },
    { path: './fonts/barlow-medium.ttf', weight: '500' },
    { path: './fonts/barlow-semibold.ttf', weight: '600' },
    { path: './fonts/barlow-bold.ttf', weight: '700' },
  ],
  variable: '--font-barlow',
  display: 'swap',
})

/** Headings and every score, total, target and tally. */
const barlowCondensed = localFont({
  src: [
    { path: './fonts/barlow-condensed-semibold.ttf', weight: '600' },
    { path: './fonts/barlow-condensed-bold.ttf', weight: '700' },
    { path: './fonts/barlow-condensed-extrabold.ttf', weight: '800' },
  ],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Score Keeper',
  description: 'Keep score for cards and domino matches between two teams.',
  manifest: '/manifest.json',
  appleWebApp: {
    // iOS ignores the manifest for "Add to Home Screen" and needs its own
    // meta tags plus an opaque (non-transparent) touch icon.
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Score Keeper',
  },
  icons: {
    icon: { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  // The page background, so mobile browser chrome matches the page instead of
  // flashing white. Both themes are declared so the OS picks the right one.
  // Duplicates of --bg from globals.css, since <meta theme-color> needs a
  // static value and can't reference a CSS custom property.
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0e1116' },
    { media: '(prefers-color-scheme: light)', color: '#f3f4f7' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      // ThemeScript sets data-theme before paint, so the server-rendered markup
      // deliberately differs from the first client HTML here.
      suppressHydrationWarning
      className={`${barlow.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col">
        <SystemThemeSync />
        <QueryProvider>
          <AuthGate>{children}</AuthGate>
          <Toaster />
        </QueryProvider>
      </body>
    </html>
  )
}
