import type { Word } from "@/lib/types";

export const wordMapHours = new Map<number, Word>([
	[1, { characters: "ONE", column: 7, row: 3 }],
	[2, { characters: "TWO", column: 9, row: 3 }],
	[3, { characters: "THREE", column: 0, row: 4 }],
	[4, { characters: "FOUR", column: 5, row: 4 }],
	[5, { characters: "FIVE", column: 9, row: 4 }],
	[6, { characters: "SIX", column: 0, row: 5 }],
	[7, { characters: "SEVEN", column: 4, row: 5 }],
	[8, { characters: "EIGHT", column: 8, row: 5 }],
	[9, { characters: "NINE", column: 0, row: 6 }],
	[10, { characters: "TEN", column: 0, row: 6 }],
	[11, { characters: "ELEVEN", column: 0, row: 6 }],
	[12, { characters: "TWELVE", column: 0, row: 7 }],
]);
