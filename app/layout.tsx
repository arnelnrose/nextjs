import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Next.js Dashboard",
    description: "A dashboard built with Next.js",
};

interface RootLayoutProps {
    children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning>
                <header className="bg-blue-400 text-white p-4">
                    <p className="text-2xl font-bold">Header</p>
                </header>
                {children}
                <footer className="bg-gray-200 text-black p-4">
                    <p className="text-2xl font-bold">Footer</p>
                </footer>
            </body>
        </html>
    );
}
