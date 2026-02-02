import type { Metadata } from "next";
import { Archivo, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import { TRPCProvider } from "@/trpc/Provider";
import { SessionProvider } from "@/components/SessionProvider";

const archivo = Archivo({ 
  subsets: ["latin"],
  variable: "--font-archivo",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "BioLink - Giải pháp Affiliate cho Creator chuyên nghiệp",
  description: "Tạo trang Bio Link chuyên nghiệp, tối ưu hóa tỷ lệ chuyển đổi affiliate cho Content Creators và Influencers.",
  keywords: ["bio link", "affiliate marketing", "content creator", "influencer", "shopee affiliate", "tiktok shop"],
  openGraph: {
    title: "BioLink - Nền tảng Bio cho Creator",
    description: "Tối ưu hóa thu nhập affiliate của bạn với BioLink.",
    type: "website",
    locale: "vi_VN",
    url: "https://biolink.vn",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${archivo.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased selection:bg-primary/20">
        <SessionProvider>
          <TRPCProvider>{children}</TRPCProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
