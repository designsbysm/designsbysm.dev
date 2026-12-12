import type { Cell, Grid } from "@/lib/types";

type FunctionProps = {
	columns: number;
	rows: number;
};

export const gridEmpty = ({ columns, rows }: FunctionProps): Grid =>
	Array(rows)
		.fill(null)
		.map(() => Array<Cell>(columns).fill({}));
