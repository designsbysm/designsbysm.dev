import Link from "next/link";
import type React from "react";

type ComponentProps = {
	children: React.ReactNode;
	href: string;
};

const SiteNavigationLink = ({ children, href }: ComponentProps) => (
	<div className="flex flex-row items-center" key={href}>
		<Link
			className="hover:text-brand-red w-full px-5 py-2 font-semibold hover:bg-white/70"
			href={href}
		>
			{children}
		</Link>
	</div>
);

export default SiteNavigationLink;
