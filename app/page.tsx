import Link from "next/link";

const page = () => {
    return (
        <>
            <h1 className="text-4xl font-bold p-6">Welcome home!</h1>
            <Link href="/blog">Blog</Link>
            <Link href="/about">About</Link>
        </>
    );
};

export default page;
