import type { Metadata } from "next";
import { basic } from "./method/basic";
import { oll } from "./method/oll";

export const metadata: Metadata = {
	title: "2x2 Intermediate",
};

// 					title: "2x2 Ortega",

const method = [oll, basic];

console.log("method", method);

const Page = () => <div></div>;

export default Page;
