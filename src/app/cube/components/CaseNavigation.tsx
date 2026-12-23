"use client";

import { faChevronLeft } from "@awesome.me/kit-7a84cf3882/icons/classic/solid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import type React from "react";

type ComponentProps = {
	children: React.ReactNode;
};

const Component = ({ children }: ComponentProps) => {
	const router = useRouter();

	return (
		<div className="relative rounded-md bg-gray-300 p-2">
			{/** biome-ignore lint/a11y/useButtonType: demo */}
			<button
				className="flex cursor-pointer flex-row items-center gap-2"
				onClick={() => router.back()}
			>
				<FontAwesomeIcon className="size-4" icon={faChevronLeft} size="sm" />
				<div className="text-xl font-semibold">{children}</div>
			</button>
		</div>
	);
};

export default Component;
