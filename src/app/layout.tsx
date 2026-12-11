import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/context/AuthContext";
import { WorkspaceProvider } from "@/lib/context/WorkspaceContext";
import { FactoryProvider } from "@/lib/context/FactoryContext";
import { SimulationProvider } from "@/lib/context/SimulationContext";
import { SoundProvider } from "@/lib/context/SoundContext";
import PageTransition from "@/components/layout/PageTransition";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghoslar",
  description: "Solar plant monitoring and energy intelligence for your inverters and arrays.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${dmSans.variable} antialiased font-sans`}
      >
        <AuthProvider>
          <WorkspaceProvider>
            <SoundProvider>
              <FactoryProvider>
                <SimulationProvider>
                  <PageTransition>
                    {children}
                  </PageTransition>
                </SimulationProvider>
              </FactoryProvider>
            </SoundProvider>
          </WorkspaceProvider>
        </AuthProvider>
      </body>
    </html>
  );
}