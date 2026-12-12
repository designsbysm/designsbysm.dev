export const NUMBER_OF_COLUMNS = 13;

export const NUMBER_OF_ROWS = 11;

export type Cell = {
	character?: string;
	fallback?: string;
};

export type Row = Cell[];

export type Grid = Row[];

export type Word = {
	characters: string;
	column: number;
	row: number;
};
