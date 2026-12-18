"use client";

import { faChevronDown, faChevronUp } from "@awesome.me/kit-7a84cf3882/icons/classic/solid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { methods } from "@/app/cube/lib/methods";

type ComponentProps = {
	method: string;
	size: string;
};

const Component = ({ method, size }: ComponentProps) => {
	const [open, setOpen] = useState(false);
	const current = methods.find((m) => m.size === size && m.key === method);
	const path = usePathname();

	return (
		<div className="relative mb-12">
			{/** biome-ignore lint/a11y/useButtonType: demo */}
			<button
				className="flex cursor-pointer flex-row items-center gap-2"
				onClick={() => setOpen((current) => !current)}
			>
				<div className="text-xl font-semibold">{current?.name || "Unknown Method"}</div>
				<FontAwesomeIcon className="size-4" icon={open ? faChevronUp : faChevronDown} />
			</button>
			<div
				className={`${open ? "block" : "hidden"} bg-background absolute top-full left-0 z-10 mt-2 flex w-fit flex-col rounded-lg border shadow-md`}
			>
				{methods.map((method) => {
					const href = `/cube/${method.size}/${method.key}`;
					const isCurrent = path === href;

					return (
						<Link
							className={`${isCurrent ? "bg-gray-400 hover:bg-gray-400" : ""} px-4 py-2 text-lg hover:bg-gray-300`}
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
