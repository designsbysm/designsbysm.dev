"use client";

import { faChevronDown, faChevronUp } from "@awesome.me/kit-7a84cf3882/icons/classic/solid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useState } from "react";
import { methods } from "@/app/cube/lib/methods";
import type { Method } from "@/app/cube/lib/types";

type ComponentProps = {
	current: Method;
};

const Component = ({ current }: ComponentProps) => {
	const [open, setOpen] = useState(false);

	return (
		<div className="relative rounded-md bg-gray-300 p-2">
			{/** biome-ignore lint/a11y/useButtonType: demo */}
			<button
				className="flex cursor-pointer flex-row items-center gap-2"
				onClick={() => setOpen((current) => !current)}
			>
				<div className="text-xl font-semibold">{current?.name || "Unknown Method"}</div>
				<FontAwesomeIcon className="size-4" icon={open ? faChevronUp : faChevronDown} size="sm" />
			</button>
			<div
				className={`${open ? "block" : "hidden"} bg-background absolute top-full left-0 z-10 mt-2 flex w-fit flex-col overflow-clip rounded-lg border shadow-md`}
			>
				{methods.map((method) => {
					const href = `/cube/${method.key}`;
					const isCurrent = current.key === method.key;
					const background = isCurrent ? "bg-gray-400 hover:bg-gray-400" : "";

					return (
						<Link
							className={`${background} px-4 py-2 text-lg hover:bg-gray-300`}
							href={href}
							key={href}
						>
							{method.name}
						</Link>
					);
				})}
			</div>
		</div>
	);
};

export default Component;
