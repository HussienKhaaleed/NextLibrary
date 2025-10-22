// Remove "use client" from layout.js
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar";
import Aurora from "./components/Aurora";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Book Library",
  description: "Explore our amazing book collection",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
        style={{
          position: "relative",
          margin: 0,
          padding: 0,
          overflow: "auto",
          backgroundColor: "black",
          color: "white",
        }}
      >
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: -1,
            pointerEvents: "none",
          }}
        >
          <Aurora
            colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
            blend={0.5}
            amplitude={1.0}
            speed={0.5}
          />
        </div>
        
        <NavBar />
        
        <main
          style={{
            minHeight: "100vh",
            paddingTop: "80px",
            paddingBottom: "40px",
            width: "100%",
            zIndex: 1,
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
};