import { notFound } from "next/navigation";

const page = async ({ params }: { params: Promise<{ reviewsId: string; productId: string }> }) => {
    const { reviewsId, productId } = await params;
    if (parseInt(reviewsId) > 1000) {
        notFound();
    }
    return (
        <div>
            Details about review {reviewsId} for product {productId}
        </div>
    );
};

export default page;
