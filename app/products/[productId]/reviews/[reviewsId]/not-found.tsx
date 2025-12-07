"use client";
import { usePathname } from "next/navigation";

const NotFound = () => {
    const pathname = usePathname();
    const productId = pathname.split("/")[2];
    const reviewsId = pathname.split("/")[4];
    return (
        <h1>
            Review Not Found for Product {productId} and Review {reviewsId}
        </h1>
    );
};

export default NotFound;
