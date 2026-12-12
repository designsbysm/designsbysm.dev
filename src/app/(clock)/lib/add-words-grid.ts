import { addWordsWords } from "./add-words-words";
import type { Grid, Word } from "./types";

export const addWordsGrid = (grid: Grid, words: Word[]): Grid =>
	grid.map((row, index) => {
		const rowWords = words.filter((word) => word.row === index);

		return addWordsWords(row, rowWords);
	});
