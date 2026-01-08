import type { Metadata } from "next";
import "../globals.css";
import Nav from "../../components/Nav";

export const metadata: Metadata = {
  title: "Lilyinit",
  description: "Lily's UX experiments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main>
      <Nav />
      {children}
    </main>
  );
}
