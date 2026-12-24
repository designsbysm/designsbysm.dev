import type { Metadata } from "next";
import { Source_Code_Pro } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/header";
import SerwistWrapper from "@/components/serwist-wrapper";

export const metadata: Metadata = {
	title: {
		default: "Scott A. Matthews :: Development Playground",
		template: "%s :: Development Playground",
	},
};

const sourceCodePro = Source_Code_Pro({
	subsets: ["latin"],
});

const Layout = ({ children }: LayoutProps<"/">) => (
	<html className={`${sourceCodePro.className} h-full antialiased`} lang="en">
		<body>
			<SiteHeader />
			<SerwistWrapper>{children}</SerwistWrapper>
		</body>
	</html>
);

export default Layout;
