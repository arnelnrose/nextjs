import React from "react";

const page = async ({ params }: { params: Promise<{ productId: string }> }) => {
    const { productId } = await params;
    return <h1 className="text-4xl font-bold p-6">Details about product {productId}</h1>;
};

export default page;
