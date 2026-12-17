import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type React from "react";
import Method from "@/app/cube/components/Method";
import type { Cases } from "@/app/cube/lib/types";
import RouxIntro from "./intros/roux/Intro";
import { pageTitle } from "./lib/page-title";
import { cornerOLL } from "./methods/4lll/oll/corner";
import { edgeOLL } from "./methods/4lll/oll/edge";
import { cornerPLL } from "./methods/4lll/pll/corner";
import { edgePLL } from "./methods/4lll/pll/edge";
import { basic } from "./methods/intermediate/basic";
import { oll } from "./methods/intermediate/oll";
import { pbl } from "./methods/ortega/pbl";
import { eo } from "./methods/roux/eo";
import { ep } from "./methods/roux/ep";
import { lr } from "./methods/roux/lr";

type MetadataProps = {
	params: Promise<{ size: string; method: string }>;
};

export const generateMetadata = async ({ params }: MetadataProps): Promise<Metadata> => {
	const { size, method } = await params;

	return {
		title: pageTitle({ method, size }),
	};
};

const Page = async ({ params }: PageProps<"/cube/[size]/[method]">) => {
	const { size, method } = await params;

	let Intro: React.ReactNode | undefined;
	let cases: Cases[] | undefined;
	switch (`${size} ${method}`) {
		case "2x2 intermediate":
			cases = [oll, basic];
			break;
		case "2x2 ortega":
			cases = [oll, pbl];
			break;
		case "3x3 4lll":
			cases = [edgeOLL, cornerOLL, cornerPLL, edgePLL];
			break;
		case "3x3 roux":
			Intro = <RouxIntro />;
			cases = [cornerOLL, cornerPLL, eo, lr, ep];
			break;
	}

	if (!cases || cases.length === 0) {
		return redirect("/cube/3x3/roux");
	}

	return (
		<>
			<h2 className="mb-8 text-3xl font-extrabold">{pageTitle({ method, size })}</h2>
			{Intro}
			<Method method={cases} />
		</>
	);
};

export default Page;
