import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/context/AuthContext";
import { FactoryProvider } from "@/lib/context/FactoryContext";
import { SimulationProvider } from "@/lib/context/SimulationContext";
import { SoundProvider } from "@/lib/context/SoundContext";
import PageTransition from "@/components/layout/PageTransition";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghost Factory Simulator",
  description: "A haunted virtual factory dashboard where AI ghost agents manage erratic machines",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${orbitron.variable} antialiased font-sans`}
      >
        <AuthProvider>
          <SoundProvider>
            <FactoryProvider>
              <SimulationProvider>
                <PageTransition>
                  {children}
                </PageTransition>
              </SimulationProvider>
            </FactoryProvider>
          </SoundProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
