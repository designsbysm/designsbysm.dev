import type { Dispatch, SetStateAction } from "react";
import SiteNavigationLink from "./navigation-link";

type ComponentProps = {
	isVisible: boolean;
	setIsVisible: Dispatch<SetStateAction<boolean>>;
};

const SiteNavigation = ({ isVisible, setIsVisible }: ComponentProps) => {
	const classes = isVisible ? "block" : "hidden";

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: demo site
		<nav className={classes} onClick={() => setIsVisible(false)}>
			<SiteNavigationLink href="/">Clock</SiteNavigationLink>
			<SiteNavigationLink href="/cube/3x3/roux">Cube</SiteNavigationLink>
			<SiteNavigationLink href="/hue">Hue</SiteNavigationLink>
		</nav>
	);
};

export default SiteNavigation;
