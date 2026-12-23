import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type React from "react";
import Method from "@/app/cube/components/Method";
import MethodNavigation from "@/app/cube/components/MethodNavigation";
import { methods } from "@/app/cube/lib/methods";
import RouxIntro from "./intros/roux/Intro";

type MetadataProps = {
	params: Promise<{ size: string; method: string }>;
};

export const generateMetadata = async ({ params }: MetadataProps): Promise<Metadata> => {
	const { size: sizeParam, method: methodParam } = await params;
	const current = methods.find((m) => m.key === `${sizeParam}/${methodParam}`);

	return {
		title: current?.name || "Missing Method",
	};
};

const Page = async ({ params }: PageProps<"/cube/[size]/[method]">) => {
	const { size: sizeParam, method: methodParam } = await params;
	const current = methods.find((m) => m.key === `${sizeParam}/${methodParam}`);
	if (!current) {
		notFound();
	}

	let Intro: React.ReactNode | undefined;
	switch (current.key) {
		case "2x2/intermediate":
		case "2x2/ortega":
		case "3x3/4lll":
			break;
		case "3x3/roux":
			Intro = <RouxIntro />;
			break;
	}

	return (
		<>
			<div className="pt-4 pb-8 sm:pt-0">
				<MethodNavigation current={current} />
			</div>
			{Intro}
			<Method steps={current.steps} />
		</>
	);
};

export default Page;
