import type { Metadata } from "next";
import { cornerOLL } from "./method/oll/corner";
import { edgeOLL } from "./method/oll/edge";
import { cornerPLL } from "./method/pll/corner";
import { edgePLL } from "./method/pll/edge";

export const metadata: Metadata = {
	title: "3x3 4LLL",
};

const method = [edgeOLL, cornerOLL, cornerPLL, edgePLL];

// console.log("method", method);

const Page = () => <div>{JSON.stringify(method)}</div>;

export default Page;
