import type { Metadata } from "next";
import { oll } from "../intermediate/method/oll";
import { pbl } from "./method/pbl";

export const metadata: Metadata = {
	title: "2x2 Ortega",
};

const method = [oll, pbl];

// console.log("method", method);

const Page = () => <div>{JSON.stringify(method)}</div>;

export default Page;
