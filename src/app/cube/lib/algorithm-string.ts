import type { Step, Turn } from "@/app/cube/lib/types";
import { algorithmAddBrackets } from "./algorithm-add-brackets";

export const algorithmString = (algorithm: Step[]) => {
	if (!algorithm) {
		return "";
	}

	return algorithm
		.flatMap(algorithmAddBrackets)
		.map((item: Turn) => item.name)
		.join(" ");
};
