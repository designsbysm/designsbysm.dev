import type { Algorithm, Turn } from "@/app/cube/lib/types";
import { algorithmAddBrackets } from "./algorithm-add-brackets";

export const algorithmString = (algorithm: Algorithm[]) => {
	if (!algorithm) {
		return "";
	}

	return algorithm
		.flatMap(algorithmAddBrackets)
		.map((item: Turn) => item.name)
		.join(" ");
};
