import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { MenuProvider } from "@/context/MenuContext";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Al-Bahr Seafood & Grill | QR Digital Menu",
  description: "Scan, explore our fresh menu, and enjoy dining at your table.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full bg-neutral-100 text-neutral-900">
        <MenuProvider>
          <div className="mx-auto min-h-screen w-full max-w-md bg-white shadow-xl relative flex flex-col">
            {children}
          </div>
        </MenuProvider>
      </body>
    </html>
  );
}
