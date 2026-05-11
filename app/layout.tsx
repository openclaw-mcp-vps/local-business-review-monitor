import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ReviewRadar — Monitor All Review Platforms for Local Businesses',
  description: 'Aggregate reviews from Google, Yelp, Facebook and more. Get sentiment analysis and AI-powered response suggestions in one unified dashboard.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4217bb12-285f-44e3-96f8-90ba8d442a10"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
