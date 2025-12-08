import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Page",
    description: "About the company",
};

export default function About() {
    return <h1 className="text-4xl font-bold p-6">About Page</h1>;
}
