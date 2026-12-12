import type { Grid } from "@/lib/types";

export const gridFallbacks = (grid: Grid): Grid => {
	const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
	let chars: string[] = [];

	const random = () => {
		if (!chars.length) {
			chars = [...alphabet];
		}

		const index = Math.floor(Math.random() * chars.length);
		const char = chars[index];
		chars.splice(index, 1);

		return char;
	};

	return grid.map((row) =>
		row.map((cell) => ({
			...cell,
			fallback: random(),
		})),
	);
};
