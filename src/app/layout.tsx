import "./globals.css";
import Image from "next/image";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen">
        {/* Main Page Content */}
        <main className="flex-1 p-10 bg-gray-100">{children}</main>

        {/* Right Side Navbar */}
        <nav className="w-48 bg-blue-600 text-white flex flex-col items-center py-6 space-y-6">
          <Link href="/" className="flex flex-col items-center space-y-2">
            <Image src="/safina sugar mill.png" alt="Home" width={50} height={50} className="rounded-full" />
            <span className="font-bold">Home</span>
          </Link>

          <Link href="/about" className="flex flex-col items-center space-y-2">
            <Image src="/sugar.jpg" alt="About" width={50} height={50} className="rounded-full" />
            <span className="font-bold">About</span>
          </Link>

          <Link href="/contact" className="flex flex-col items-center space-y-2">
            <Image src="/sugar3.jpg" alt="Contact" width={50} height={50} className="rounded-full" />
            <span className="font-bold">Contact</span>
          </Link>
        </nav>
      </body>
    </html>
  );
}
