import type { Metadata } from "next";
import Method from "@/app/cube/components/Method";
import { oll } from "../intermediate/method/oll";
import { pbl } from "./method/pbl";

export const metadata: Metadata = {
	title: "2x2 Ortega",
};

const method = [oll, pbl];

const Page = () => <Method method={method} />;

export default Page;
