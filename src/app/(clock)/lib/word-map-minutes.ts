import type { Word } from "./types";

export const wordMapMinutes = new Map<number, Word>([
	[5, { characters: "FIVE", column: 0, row: 3 }],
	[10, { characters: "TEN", column: 3, row: 1 }],
	[15, { characters: "QUARTER", column: 0, row: 2 }],
	[20, { characters: "TWENTY", column: 7, row: 2 }],
	[30, { characters: "HALF", column: 8, row: 1 }],
]);
