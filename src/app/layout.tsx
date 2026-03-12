import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GrantScout — Find Grants Your Business Qualifies For",
  description: "Stop leaving free money on the table. GrantScout matches your business to federal and state grants worth $10K-$500K+. Industry + State wizard. Real program names. Real deadlines. $19/mo — not $199/yr for a directory.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
