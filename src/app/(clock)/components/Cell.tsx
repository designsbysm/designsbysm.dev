import type { Cell } from "../lib/types";

type ComponentProps = {
	cell: Cell;
};

const Component = ({ cell: { character, fallback } }: ComponentProps) => {
	const classes = character ? "text-foreground" : "text-fallback";

	return (
		<div className={`${classes} flex items-center justify-center text-[5vmin] font-light`}>
			{character ? character : fallback}
		</div>
	);
};

export default Component;
