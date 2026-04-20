import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Boy — The Super Awesome Gaming Agency",
  description:
    "Influencer Marketing. Digital Strategy & Media. Creative Direction. Audiovisual Production. Deep in gaming culture. Built to disrupt — not to impress.",
  metadataBase: new URL("https://www.digitalboy.gg"),
  openGraph: {
    title: "Digital Boy — The Super Awesome Gaming Agency",
    description: "Deep in gaming culture. Built to disrupt — not to impress.",
    url: "https://www.digitalboy.gg",
    siteName: "Digital Boy",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Boy — The Super Awesome Gaming Agency",
    description: "Deep in gaming culture. Built to disrupt — not to impress.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-grotesk antialiased">{children}</body>
    </html>
  );
}
