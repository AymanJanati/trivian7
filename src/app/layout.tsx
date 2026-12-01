import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/archivo-black/400.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "CyphX Clubs Kickoff // Arcade",
  description:
    "Kick off CyphX Clubs with six arcade challenges. Test your reflexes, memory, aim, focus, logic and rhythm. Leave your tag and climb the leaderboard.",
  robots: { index: true, follow: true },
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
