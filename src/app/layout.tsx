import type { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		default: "Scott A. Matthews :: Development Playground",
		template: "%s :: Scott A. Matthews",
	},
};

const Layout = ({ children }: LayoutProps<"/">) => (
	<html className="h-full antialiased" lang="en">
		<body>{children}</body>
	</html>
);

export default Layout;
