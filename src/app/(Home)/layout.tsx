import type { Metadata } from "next";
import "../globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Smart And Unified System For College ERP ",
  description:
    "A comprehensive ERP system designed to streamline and enhance college management processes, ensuring efficiency and effectiveness in administrative tasks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body data-theme="light" className={`antialiased`}>
        <Toaster />
        {children}
      </body>
    </html>
  );
}
