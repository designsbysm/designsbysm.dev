import "./cube.css";

const Layout = ({ children }: LayoutProps<"/cube">) => (
	<div className="mt-8 mr-6 ml-6 pb-6 sm:mt-6 sm:ml-48" data-theme="cube">
		{children}
	</div>
);

export default Layout;
