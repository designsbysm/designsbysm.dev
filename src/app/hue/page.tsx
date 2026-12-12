import type { Metadata } from "next";
import Color from "@/app/hue/components/Color";

export const metadata: Metadata = {
	title: "Hue",
};

const Page = () => <Color />;

export default Page;
