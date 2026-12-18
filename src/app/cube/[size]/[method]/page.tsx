import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type React from "react";
import Method from "@/app/cube/components/Method";
import PageName from "@/app/cube/components/PageName";
import { methods } from "@/app/cube/lib/methods";
import RouxIntro from "./intros/roux/Intro";

type MetadataProps = {
	params: Promise<{ size: string; method: string }>;
};

export const generateMetadata = async ({ params }: MetadataProps): Promise<Metadata> => {
	const { size: sizeParam, method: methodParam } = await params;
	const method = methods.find((m) => m.size === sizeParam && m.key === methodParam);

	return {
		title: method?.name || "Missing Method",
	};
};

const Page = async ({ params }: PageProps<"/cube/[size]/[method]">) => {
	const { size: sizeParam, method: methodParam } = await params;
	const method = methods.find((m) => m.size === sizeParam && m.key === methodParam);

	let Intro: React.ReactNode | undefined;
	switch (`${sizeParam} ${methodParam}`) {
		case "2x2 intermediate":
		case "2x2 ortega":
		case "3x3 4lll":
			break;
		case "3x3 roux":
			Intro = <RouxIntro />;
			break;
	}

	if (!method) {
		notFound();
	}

	return (
		<>
			<div className="mb-8 flex flex-row gap-4">
				{methods.map((method) => {
					const href = `/cube/${method.size}/${method.key}`;

					return (
						<Link href={href} key={href}>
							{method.name}
						</Link>
					);
				})}
			</div>
			<PageName>{method.name}</PageName>
			{Intro}
			<Method currentPath={`/cube/${sizeParam}/${methodParam}`} steps={method.steps} />
		</>
	);
};

export default Page;
