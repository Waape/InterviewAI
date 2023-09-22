import "../styles/globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Waape - AI-Powered Technical Interviews",
  openGraph: {
    title: "Waape - AI-Powered Technical Interviews",
    description:
      "Waape Interviews is an AI-powered interview platform that helps you practice for your next job interview.",
    images: [
      {
        url: "https://interviews.waape.io/opengraph-image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Waape - AI-Powered Technical Interviews",
    description:
      "Waape is an AI-powered technical interview platform that helps you practice for your next job interview.",
    images: ["https://interviews.waape.io/opengraph-image"],
    creator: "@tmeyer_me",
  },
  metadataBase: new URL("https://interviews.waape.io"),
  themeColor: "#FFF",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="scroll-smooth antialiased [font-feature-settings:'ss01']">
        {children}
      </body>
    </html>
  );
}
