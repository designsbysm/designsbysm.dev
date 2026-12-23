import "./cube.css";

const Layout = ({ children }: LayoutProps<"/cube">) => (
	<div className="mt-12 mr-6 ml-6 pb-6 sm:mt-0 sm:ml-48" data-theme="cube">
		{children}
	</div>
);

export default Layout;
