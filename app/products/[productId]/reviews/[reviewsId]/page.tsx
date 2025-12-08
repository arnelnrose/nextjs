import { notFound } from "next/navigation";

const page = async ({ params }: { params: Promise<{ reviewsId: string; productId: string }> }) => {
    const { reviewsId, productId } = await params;
    if (parseInt(reviewsId) > 1000) {
        notFound();
    }
    return (
        <h1 className="text-4xl font-bold p-6">
            Review {reviewsId} for product {productId}
        </h1>
    );
};

export default page;
