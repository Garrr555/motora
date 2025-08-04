import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/store/Providers";
import Header from "@/components/Header";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "User Manager",
  description: "User Management App with Next.js, Redux, and TailwindCSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-500 text-gray-900">
        <Providers>
          <Header />
          <main className="container mx-auto px-4 pt-28">{children}</main>
        </Providers>
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}
