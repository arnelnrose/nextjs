import { Metadata } from "next";

export const generateMetadata = async ({ params }: ProductIdPageProps): Promise<Metadata> => {
    const id = (await params).productId;
    if (parseInt(id) > 1000) {
        return {
            title: "Product Not Found",
            description: "Product not found",
        };
    }
    return {
        title: `Product ${id}`,
        description: `Product ${id} details page`,
    };
};

type ProductIdPageProps = {
    params: Promise<{ productId: string }>;
};

const page = async ({ params }: ProductIdPageProps) => {
    const { productId } = await params;
    return <h1 className="text-4xl font-bold p-6">Details about product {productId}</h1>;
};

export default page;
