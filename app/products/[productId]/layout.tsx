const ProductDetailsLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            {children}
            <h2 className="text-2xl font-bold p-6">Featured Products</h2>
            <h2 className="text-xl font-bold p-6">Product 1</h2>
            <h2 className="text-xl font-bold p-6">Product 2</h2>
            <h2 className="text-xl font-bold p-6">Product 3</h2>
        </>
    );
};

export default ProductDetailsLayout;
