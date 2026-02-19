import type { Metadata } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import "./globals.css"

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "700"],
})

export const metadata: Metadata = {
  title: "Kuensel Phodrang - Buddha Dordenma, Thimphu, Bhutan",
  description:
    "The Buddha Dordenma statue stands as a monumental symbol of compassion and spiritual awakening in the heart of Bhutan. A 169-foot gilded bronze statue at Kuensel Phodrang, Thimphu.",
}

export const viewport = {
  themeColor: "#b8962e",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${lato.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
