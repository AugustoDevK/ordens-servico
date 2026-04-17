import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import ApolloWrapper from "@/providers/ApolloProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Monitoro — Sistema de Gestão",
  description: "ERP Grupo A7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-inter`}>
        <ApolloWrapper>
          {children}
        </ApolloWrapper>
      </body>
    </html>
  );
}