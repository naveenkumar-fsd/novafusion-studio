import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaFusion Studio | Creative Design Agency",
  description:
    "Premium Creative Design Agency built with Next.js. We help startups and businesses create modern websites, user experiences and digital products that stand out.",
  keywords: [
    "design agency",
    "UI/UX design",
    "web development",
    "brand strategy",
    "digital marketing",
  ],
  authors: [{ name: "NovaFusion Studio" }],
  openGraph: {
    title: "NovaFusion Studio | Creative Design Agency",
    description:
      "Premium Creative Design Agency. Modern websites, user experiences and digital products.",
    type: "website",
  },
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
