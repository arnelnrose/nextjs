import React from "react";

interface DocsPageParams {
    slug?: string[];
}

const page = async ({ params }: { params: Promise<DocsPageParams> }) => {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;

    if (!slug || slug.length === 0) {
        return <h1>Docs Home Page</h1>;
    }

    if (slug.length === 2) {
        return (
            <h1>
                Viewing docs for feature {slug[0]} and concept {slug[1]}
            </h1>
        );
    }

    if (slug.length === 1) {
        return <h1>Viewing docs for feature {slug[0]}</h1>;
    }

    return <h1>Docs Home Page</h1>;
};

export default page;
