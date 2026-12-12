import { Source_Code_Pro } from "next/font/google";
import "./globals.css";

const sourceCodePro = Source_Code_Pro({
	subsets: ["latin"],
});

const Layout = ({ children }: LayoutProps<"/hue">) => (
	<div className={`${sourceCodePro.className}`}>{children}</div>
);

export default Layout;
