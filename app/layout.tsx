import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TM-X Industrial Control",
  description: "Keyence TM-X5065 Measurement System Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body
        className="min-h-full flex flex-col font-sans"
        style={{ fontFamily: 'Helvetica, "Helvetica Neue", Arial, sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
