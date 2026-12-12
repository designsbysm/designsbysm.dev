import type { Word } from "./types";

export const wordMapHours = new Map<number, Word>([
	[1, { characters: "ONE", column: 7, row: 4 }],
	[2, { characters: "TWO", column: 10, row: 4 }],
	[3, { characters: "THREE", column: 2, row: 5 }],
	[4, { characters: "FOUR", column: 8, row: 5 }],
	[5, { characters: "FIVE", column: 1, row: 6 }],
	[6, { characters: "SIX", column: 10, row: 6 }],
	[7, { characters: "SEVEN", column: 0, row: 7 }],
	[8, { characters: "EIGHT", column: 5, row: 7 }],
	[9, { characters: "NINE", column: 2, row: 8 }],
	[10, { characters: "TEN", column: 8, row: 8 }],
	[11, { characters: "ELEVEN", column: 1, row: 9 }],
	[12, { characters: "TWELVE", column: 7, row: 9 }],
]);
