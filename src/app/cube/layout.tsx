import "./cube.css";
import Link from "next/link";
import { methods } from "@/app/cube/lib/methods";

const Layout = ({ children }: LayoutProps<"/cube">) => (
	<div className="mt-6 mr-6 ml-48 pb-6" data-theme="cube">
		<div className="mb-8 flex flex-row gap-4">
			{methods.map((method) => {
				const href = `/cube/${method.size}/${method.key}`;

				return (
					<Link href={href} key={href}>
						{method.name}
					</Link>
				);
			})}
		</div>
		{children}
	</div>
);

export default Layout;
