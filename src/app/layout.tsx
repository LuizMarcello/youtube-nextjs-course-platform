import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "CodarSe - Os melhores cursos de programação gratuitos.",
  description: "Os melhores cursos de programação gratuitos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-Br"
      className={`${nunito.variable} h-full antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
