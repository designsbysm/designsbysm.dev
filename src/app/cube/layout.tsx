import "./cube.css";

const Layout = ({ children }: LayoutProps<"/cube">) => (
	<div className="mt-6 mr-6 ml-48 pb-6" data-theme="cube">
		{children}
	</div>
);

export default Layout;
