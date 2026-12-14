import { faBars } from "@awesome.me/kit-7a84cf3882/icons/classic/solid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Dispatch, SetStateAction } from "react";

type ComponentProps = {
	isVisible: boolean;
	setIsVisible: Dispatch<SetStateAction<boolean>>;
};

const MoreButton = ({ isVisible, setIsVisible }: ComponentProps) => (
	<button
		aria-expanded={isVisible}
		className="hover:text-brand-red min-h-10 w-full cursor-pointer px-5 py-2 text-sm font-semibold hover:bg-white/70"
		onClick={() => setIsVisible((prev) => !prev)}
		type="button"
	>
		<div className="flex flex-row items-center gap-2">
			<FontAwesomeIcon className="size-4" icon={faBars} />
			Menu
		</div>
	</button>
);

export default MoreButton;
