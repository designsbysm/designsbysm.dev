import type { Row, Word } from "@/lib/types";

export const addWordsWords = (row: Row, words: Word[]): Row => {
	const rowMap = new Map<number, string>();

	words.forEach((word) => {
		const characters = [...word.characters];
		characters.forEach((character, index) => {
			rowMap.set(word.column + index, character);
		});
	});

	return row.map((cell, index) => ({ ...cell, character: rowMap.get(index) }));
};
