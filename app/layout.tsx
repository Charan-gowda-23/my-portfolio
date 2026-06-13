import './globals.css'
import { Playfair_Display } from 'next/font/google'
import { ThemeProvider } from "@/components/ThemeProvider" // Crucial for dark mode to function

// Using Playfair Display for a classic, editorial vintage look
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning prevents local theme caching mismatch console errors
    <html lang="en" className={`${serif.variable} scroll-smooth`} suppressHydrationWarning>
      {/* 
        FIXED: Applied 'bg-[#f7f4ef]' for light mode. 
        This Alabaster color provides an expensive, editorial feel that pairs perfectly 
        with solid black lettering and sharp golden-amber accents.
      */}
      <body className="bg-[#f7f4ef] dark:bg-slate-950 text-slate-950 dark:text-slate-100 antialiased transition-colors duration-500 relative min-h-screen overflow-x-hidden">
        
        {/* Wrapping application within the provider to let theme buttons toggle classes */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          
          {/* Cinematic Ambient Glow Background Effects */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0 opacity-40 dark:opacity-20">
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-amber-500/20 blur-[120px] animate-ambient-glow" />
            <div className="absolute top-[30%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-orange-600/10 blur-[100px] animate-ambient-glow [animation-delay:3s]" />
          </div>

          {/* The actual page content */}
          <div className="relative z-10">
            {children}
          </div>

        </ThemeProvider>
        
      </body>
    </html>
  )
}