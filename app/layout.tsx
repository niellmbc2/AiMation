import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "AiMation - Automate Your Business with AI & No-Code Tools",
  description:
    "Empower your small or medium business with AI-powered workflow automation using Monday.com, Make.com, Zapier, Notion, GoHighLevel, ChatGPT, and GeminiAI.",
  generator: "v0.app",
  keywords:
    "AI automation, workflow automation, no-code tools, business automation, Monday.com, Make.com, Zapier, Notion, GoHighLevel, ChatGPT, GeminiAI",
  authors: [{ name: "AiMation Team" }],
  openGraph: {
    title: "AiMation - Automate Your Business with AI & No-Code Tools",
    description: "Empower your small or medium business with AI-powered workflow automation.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
