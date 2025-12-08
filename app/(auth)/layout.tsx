interface AuthLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: Readonly<AuthLayoutProps>) {
    return (
        <>
            {/* <header className="bg-blue-400 text-white p-4">
                <p className="text-2xl font-bold">Header</p>
            </header> */}
            {children}
            <footer className="bg-gray-200 text-black p-4">
                <p className="text-2xl font-bold">Footer</p>
            </footer>
        </>
    );
}
