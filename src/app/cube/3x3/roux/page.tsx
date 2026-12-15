import type { Metadata } from "next";
import Method from "@/app/cube/components/Method";
import { cornerOLL } from "../4lll/method/oll/corner";
import { cornerPLL } from "../4lll/method/pll/corner";
import { eo } from "./method/eo";
import { ep } from "./method/ep";
import { lr } from "./method/lr";

export const metadata: Metadata = {
	title: "3x3 Roux",
};

const method = [cornerOLL, cornerPLL, eo, lr, ep];

const Page = () => <Method method={method} />;

export default Page;
