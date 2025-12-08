import Link from "next/link";

const ProductList = () => {
    const productId = 1000;

    return (
        <>
            <Link href="/products/1">Home</Link>
            <h1 className="text-4xl font-bold p-6">Product List Page</h1>
            <Link href="/products/1">Product 1</Link> <br />
            <Link href="/products/2">Product 2</Link> <br />
            <Link href={`/products/${productId}`}>Product 3</Link> <br />
        </>
    );
};

export default ProductList;
