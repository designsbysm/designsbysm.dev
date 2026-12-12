import { wordListHours } from "@/lib/word-list-hours";
import { wordListMinutes } from "@/lib/word-list-minutes";
import { wordMapOthers } from "@/lib/word-map-others";

export const getWordList = (hours: number, minutes: number) =>
	[
		wordMapOthers.get("its"),
		wordListMinutes(minutes),
		wordListHours(hours, minutes),
		wordMapOthers.get("oclock"),
	]
		.flat()
		.filter((word) => !!word);
