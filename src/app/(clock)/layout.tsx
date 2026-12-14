import "./clock.css";

const Layout = ({ children }: LayoutProps<"/">) => (
	<div data-theme="clock">{children}</div>
);

export default Layout;
