import "./cube.css";
import Link from "next/link";

const Layout = ({ children }: LayoutProps<"/cube">) => (
	<div className="mt-6 mr-6 ml-48 pb-6" data-theme="cube">
		<div className="mb-8 flex flex-row gap-4">
			<Link href="/cube/2x2/intermediate">2x2 Intermediate</Link>
			<Link href="/cube/2x2/ortega">2x2 Ortega</Link>
			<Link href="/cube/3x3/4lll">3x3 4LLL</Link>
			<Link href="/cube/3x3/roux">3x3 Roux</Link>
		</div>
		{children}
	</div>
);

export default Layout;
