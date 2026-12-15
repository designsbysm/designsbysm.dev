import type { Step } from "@/app/cube/lib/types";

export const algorithmAddBrackets = (step: Step): Step => {
	if (!Array.isArray(step)) {
		return step;
	}

	return step.map((turn, index, list) => {
		const update = { ...turn };

		if (index === 0) {
			update.name = `(${update.name}`;
		} else if (list.length === index + 1) {
			update.name = `${update.name})`;
		}

		return update;
	});
};
