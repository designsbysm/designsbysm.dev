import type { Metadata } from "next";
import { basic } from "./method/basic";
import { oll } from "./method/oll";

export const metadata: Metadata = {
	title: "2x2 Intermediate",
};

const method = [oll, basic];

// console.log("method", method);

const Page = () => <div>{JSON.stringify(method)}</div>;

export default Page;
