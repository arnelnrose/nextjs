const ProductDetailsLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            {children}
            <h2 className="text-2xl font-bold p-6">Featured Products</h2>
        </>
    );
};

export default ProductDetailsLayout;
