import type { Metadata } from "next";
import Clock from "./components/Clock";

export const metadata: Metadata = {
	title: "Word Clock",
};

const Page = () => <Clock />;

export default Page;
