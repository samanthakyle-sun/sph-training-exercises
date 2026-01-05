import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "The Casual Archive",
  description: "A simple blog built with Next.js and Markdown.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-900">
        <Header />
        {children}
      </body>
    </html>
  );
}
