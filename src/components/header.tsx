"use client";

import Link from "next/link";
import { useState } from "react";
import SiteLogo from "@/components/logo";
import MoreButton from "@/components/more-button";
import SiteNavigation from "@/components/navigation";

const SiteHeader = () => {
	const [isVisible, setIsVisible] = useState(false);

	return (
		<header className="fixed top-0 z-10 ml-6">
			<div className="bg-brand-red flex w-fit min-w-35 flex-col rounded-b-2xl text-white">
				<MoreButton isVisible={isVisible} setIsVisible={setIsVisible} />
				<SiteNavigation isVisible={isVisible} setIsVisible={setIsVisible} />
				<Link className="mt-8 hidden w-full sm:flex" href="/">
					<SiteLogo className="mx-auto mt-5 place-self-end" />
				</Link>
			</div>
		</header>
	);
};

export default SiteHeader;
