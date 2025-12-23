import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'DisasterGuard AI - IT Disaster Prevention & Pipeline Management',
  description: 'Predict, Prevent, and Automate IT Incidents for a Seamless Digital Experience',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}


