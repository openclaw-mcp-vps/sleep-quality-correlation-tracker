import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sleep Quality Correlation Tracker",
  description: "Find what activities impact your sleep quality. Log daily habits and correlate them with wearable sleep data."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2f2138b1-d957-43d2-a9f1-0d1b6acab657"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
