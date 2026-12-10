import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://philip-nilsson.vercel.app"),
  title: "Philip Nilsson — Technical Process Specialist & Automation Developer",
  description:
    "19+ years in enterprise IT operations, Windows 11 & Intune migrations, PowerShell/Python automation, AI workflows, and full-stack web development.",
  keywords: [
    "Philip Nilsson",
    "Technical Process Specialist",
    "IT Automation",
    "Windows 11 Migration",
    "Microsoft Intune",
    "PowerShell",
    "Python",
    "Next.js",
    "n8n",
    "Älmhult",
  ],
  authors: [{ name: "Philip Nilsson", url: "https://philip-nilsson.vercel.app" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://philip-nilsson.vercel.app",
    siteName: "Philip Nilsson",
    title: "Philip Nilsson — Technical Process Specialist & Automation Developer",
    description:
      "19+ years in enterprise IT operations, Windows 11 & Intune migrations, automation scripting, and full-stack development.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Philip Nilsson — Technical Process Specialist & Automation Developer",
    description:
      "19+ years in enterprise IT operations, Windows 11 & Intune migrations, automation scripting, and full-stack development.",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var theme = (stored === 'dark' || stored === 'light') ? stored : 'dark';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`dark ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-bg-primary text-text-primary">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
