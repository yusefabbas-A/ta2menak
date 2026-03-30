import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ta2menak — Social Insurance Calculator 2026",
  description: "Quick and accurate calculation of Egyptian social insurance contributions according to 2026 rules. احسب مستحقاتك التأمينية بدقة وسهولة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="app-wrapper">{children}</body>
    </html>
  );
}
