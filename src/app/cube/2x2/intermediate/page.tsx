import type { Metadata } from "next";
import Method from "@/app/cube/components/Method";
import { basic } from "./method/basic";
import { oll } from "./method/oll";

export const metadata: Metadata = {
	title: "2x2 Intermediate",
};

const method = [oll, basic];

const Page = () => <Method method={method} />;

export default Page;
