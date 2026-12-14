import "./cube.css";

const Layout = ({ children }: LayoutProps<"/cube">) => (
	<div data-theme="cube">{children}</div>
);

export default Layout;
