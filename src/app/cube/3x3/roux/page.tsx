import type { Metadata } from "next";
import { cornerOLL } from "../4lll/method/oll/corner";
import { cornerPLL } from "../4lll/method/pll/corner";
import { eo } from "./method/eo";
import { ep } from "./method/ep";
import { lr } from "./method/lr";

export const metadata: Metadata = {
	title: "3x3 Roux",
};

const method = [cornerOLL, cornerPLL, eo, lr, ep];

// console.log("method", method);

const Page = () => <div>{JSON.stringify(method)}</div>;

export default Page;
