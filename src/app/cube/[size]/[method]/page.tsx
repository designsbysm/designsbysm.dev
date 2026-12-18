import type { Metadata } from "next";
import type React from "react";
import Method from "@/app/cube/components/Method";
import { methods } from "@/app/cube/lib/methods";
import RouxIntro from "./intros/roux/Intro";

type MetadataProps = {
	params: Promise<{ size: string; method: string }>;
};

export const generateMetadata = async ({ params }: MetadataProps): Promise<Metadata> => {
	const { size, method } = await params;
	const methodData = methods.find((m) => m.size === size && m.key === method);

	return {
		title: methodData?.name || "Missing Method",
	};
};

const Page = async ({ params }: PageProps<"/cube/[size]/[method]">) => {
	const { size, method } = await params;
	const methodData = methods.find((m) => m.size === size && m.key === method);

	let Intro: React.ReactNode | undefined;
	switch (`${size} ${method}`) {
		case "2x2 intermediate":
		case "2x2 ortega":
		case "3x3 4lll":
			break;
		case "3x3 roux":
			Intro = <RouxIntro />;
			break;
	}

	if (!methodData) {
		return <h2 className="mb-8 text-3xl font-extrabold">Missing Method</h2>;
	}

	return (
		<>
			<h2 className="mb-8 text-3xl font-extrabold">{methodData.name}</h2>
			{Intro}
			<Method steps={methodData.steps} />
		</>
	);
};

export default Page;
