import type { Metadata } from "next";
import { Source_Code_Pro } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
	title: {
		default: "Scott A. Matthews :: Development Playground",
		template: "%s :: Scott A. Matthews",
	},
};

const sourceCodePro = Source_Code_Pro({
	subsets: ["latin"],
});

const Layout = ({ children }: LayoutProps<"/">) => (
	<html className={`${sourceCodePro.className} h-full antialiased`} lang="en">
		<body>{children}</body>
	</html>
);

export default Layout;
