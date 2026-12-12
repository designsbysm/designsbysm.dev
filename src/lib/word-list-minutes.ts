import { isBetween } from "@/lib/is-between";
import type { Word } from "@/lib/types";
import { wordMapMinutes } from "@/lib/word-map-minutes";
import { wordMapOthers } from "@/lib/word-map-others";

export const wordListMinutes = (minutes: number) => {
	const words: (Word | undefined)[] = [];

	if (isBetween(2, 7, minutes) || isBetween(53, 58, minutes)) {
		words.push(wordMapMinutes.get(5));
		words.push(wordMapOthers.get("minutes"));
	} else if (isBetween(7, 13, minutes) || isBetween(47, 53, minutes)) {
		words.push(wordMapMinutes.get(10));
		words.push(wordMapOthers.get("minutes"));
	} else if (isBetween(13, 17, minutes) || isBetween(42, 47, minutes)) {
		words.push(wordMapMinutes.get(15));
		words.push(wordMapOthers.get("a"));
	} else if (isBetween(17, 25, minutes) || isBetween(35, 42, minutes)) {
		words.push(wordMapMinutes.get(20));
		words.push(wordMapOthers.get("minutes"));
	} else if (isBetween(25, 35, minutes)) {
		words.push(wordMapMinutes.get(30));
		words.push(wordMapOthers.get("a"));
	}

	if (minutes > 30) {
		words.push(wordMapOthers.get("to"));
	} else {
		words.push(wordMapOthers.get("past"));
	}

	return words;
};
