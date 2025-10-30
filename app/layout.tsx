import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "BAGGY – Luxury Management System",
  description: "ระบบจัดการร้านกระเป๋าแบรนด์เนมสุดหรู",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body
        className={`${poppins.className} antialiased`}
        style={{
          background: "radial-gradient(circle at top, #111 0%, #000 100%)",
          color: "#f5f5f5",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <header
          style={{
            background: "linear-gradient(to right, #2a2a2a, #1a1a1a)",
            borderBottom: "1px solid rgba(255, 215, 0, 0.3)",
            boxShadow: "0 4px 25px rgba(255, 215, 0, 0.08)",
            padding: "1.2rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 20,
          }}
        >
          <Link
            href="/"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              color: "#d4af37",
              textShadow:
                "0 0 10px rgba(255,215,0,0.4), 2px 2px 10px rgba(0,0,0,0.6)",
              letterSpacing: "3px",
              textTransform: "uppercase",
              transition: "all 0.3s ease",
            }}
          >
            Management System
          </Link>
        </header>

        {/* เส้นทอง */}
        <div
          style={{
            width: "100%",
            height: "1.5px",
            background:
              "linear-gradient(to right, rgba(255,215,0,0.3), rgba(255,255,255,0.1), rgba(255,215,0,0.3))",
          }}
        />

        {/* Main content */}
        <main
          style={{
            flex: 1,
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "2.5rem 1.2rem",
          }}
        >
          {children}
        </main>

        {/* Footer */}
        <footer
          style={{
            textAlign: "center",
            padding: "2rem 0",
            color: "#aaa",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            fontSize: "0.85rem",
            letterSpacing: "1px",
          }}
        >
          © {new Date().getFullYear()} BAGGY — Luxury Management System
        </footer>

        {/* เอฟเฟกต์แสงพื้นหลัง */}
        <div
          style={{
            position: "fixed",
            top: "-100px",
            right: "-100px",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(255,215,0,0.15), transparent 70%)",
            filter: "blur(100px)",
            zIndex: 0,
          }}
        />
      </body>
    </html>
  );
}
