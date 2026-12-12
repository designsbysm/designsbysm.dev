import type { Metadata } from "next";
import { Source_Code_Pro } from "next/font/google";
import "@/app/globals.css";

const sourceCodePro = Source_Code_Pro({
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Word Clock",
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
	<html className={`${sourceCodePro.className} h-full antialiased`} lang="en">
		<body className="">{children}</body>
	</html>
);

export default RootLayout;
