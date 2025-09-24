import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Setembro Amarelo - Você não está sozinho",
  description: "Campanha de conscientização sobre prevenção ao suicídio e valorização da vida. Você não está sozinho.",
  keywords: "setembro amarelo, prevenção suicídio, saúde mental, CVV, apoio emocional",
  authors: [{ name: "Setembro Amarelo" }],
  openGraph: {
    title: "Setembro Amarelo - Você não está sozinho",
    description: "Campanha de conscientização sobre prevenção ao suicídio e valorização da vida.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${poppins.variable} antialiased`}>
      <body className="font-sans bg-background text-foreground min-h-screen">{children}</body>
    </html>
  )
}
