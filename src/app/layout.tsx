import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Background from "@/components/Background";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Litbangmaha — Departemen Penelitian & Pengembangan Mahasiswa",
  description:
    "Website resmi Departemen Penelitian dan Pengembangan Mahasiswa (Litbangmaha) BEM Universitas Lampung. Membangun Inovasi, Mengembangkan Potensi.",
  keywords: [
    "Litbangmaha",
    "Penelitian",
    "Pengembangan Mahasiswa",
    "BEM",
    "Universitas Lampung",
    "Riset Mahasiswa",
  ],
  authors: [{ name: "Departemen Litbangmaha BEM Universitas Lampung" }],
  openGraph: {
    title: "Litbangmaha — Departemen Penelitian & Pengembangan Mahasiswa",
    description:
      "Membangun Inovasi, Mengembangkan Potensi. Wadah kolaborasi untuk mahasiswa yang ingin berkontribusi dalam penelitian dan pengembangan diri.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        <Background />
        {/* Dark overlay — sits above background, below content for contrast */}
        <div className="fixed inset-0 z-[1] bg-black/60 pointer-events-none" />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
