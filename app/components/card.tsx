import React from "react";

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

const Card = ({ children, className = "" }: CardProps) => {
    return (
        <div
            className={`p-[100px] m-2 shadow-md border border-gray-300 flex justify-center items-center bg-white ${className}`}
        >
            {children}
        </div>
    );
};

export default Card;
