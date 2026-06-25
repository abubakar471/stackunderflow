import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import localFont from 'next/font/local';
import ThemeProvider from '@/context/Theme';
import { Toaster } from '@/components/ui/sonner';

const inter = localFont({
  src: '../public/fonts/Inter.ttf',
  variable: '--font-inter',
  weight: '100 200 300 400 500 600 700 800 900',
  display: 'swap',
});

const spaceGrotesk = localFont({
  src: '../public/fonts/SpaceGroteskVF.ttf',
  variable: '--font-space-grotesk',
  weight: '100 200 300 400 500 600 700 800 900',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'StackUnderflow',
  description:
    "A community for developers to engage and share their QnA. For anyone who wants to get a feel a family like environment and It's free to use",
  icons: {
    icon: '/images/site-logo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${inter.className} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>

      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>

        <Toaster
          position="top-center"
          toastOptions={{
            classNames: {
              error: 'bg-red-600! text-white!',
            },
          }}
        />
      </body>
    </html>
  );
}
