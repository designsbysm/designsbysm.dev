import { wordListHours } from "./word-list-hours";
import { wordListMinutes } from "./word-list-minutes";
import { wordMapOthers } from "./word-map-others";

export const getWordList = (hours: number, minutes: number) =>
	[
		wordMapOthers.get("its"),
		wordListMinutes(minutes),
		wordListHours(hours, minutes),
		wordMapOthers.get("oclock"),
	]
		.flat()
		.filter((word) => !!word);
