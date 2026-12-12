import type { Word } from "@/lib/types";

export const wordMapMinutes = new Map<number, Word>([
	[5, { characters: "FIVE", column: 0, row: 2 }],
	[10, { characters: "TEN", column: 6, row: 0 }],
	[15, { characters: "QUARTER", column: 0, row: 1 }],
	[20, { characters: "TWENTY", column: 7, row: 1 }],
	[30, { characters: "HALF", column: 9, row: 0 }],
]);
