import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Avinash Shukla | Full-Stack Developer in Bhopal",
  description: "Portfolio of Avinash Shukla, a full-stack developer and MCA student in Bhopal. Explore mobile and web projects built with React, Node.js, and React Native.",
  alternates: { canonical: "https://avinash-shukla1.github.io/Avinash-portfolio/" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col bg-background">
            <Navbar />
            <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
