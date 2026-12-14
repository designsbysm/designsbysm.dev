import "./hue.css";

const Layout = ({ children }: LayoutProps<"/hue">) => (
	<div data-theme="hue">{children}</div>
);

export default Layout;
