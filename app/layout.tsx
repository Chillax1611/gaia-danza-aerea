import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="antialiased bg-slate-50 text-slate-900 pt-20">
        {" "}
        {/* pt-20 compensa la altura del Navbar */}
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
