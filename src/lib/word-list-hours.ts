import { wordMapHours } from "@/lib/word-map-hours";

export const wordListHours = (hours: number, minutes: number) => {
	if (minutes > 30) {
		hours++;
	}

	if (hours > 12) {
		hours = hours - 12;
	} else if (hours === 0) {
		hours = 12;
	}

	return wordMapHours.get(hours);
};
