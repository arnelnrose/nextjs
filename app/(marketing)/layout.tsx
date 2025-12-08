import { Metadata } from "next";

interface MarketingLayoutProps {
    children: React.ReactNode;
}

export const metadata: Metadata = {
    title: "Next.js Marketing",
    description: "A marketing website built with Next.js",
};

export default function MarketingLayout({ children }: Readonly<MarketingLayoutProps>) {
    return (
        <>
            <header className="bg-blue-400 text-white p-4">
                <p className="text-2xl font-bold">Header</p>
            </header>
            {children}
            <footer className="bg-gray-200 text-black p-4">
                <p className="text-2xl font-bold">Footer</p>
            </footer>
        </>
    );
}
