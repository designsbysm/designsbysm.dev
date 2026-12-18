import type { Algorithm } from "@/app/cube/lib/types";

export const algorithmAddBrackets = (turn: Algorithm): Algorithm => {
	if (!Array.isArray(turn)) {
		return turn;
	}

	return turn.map((turn, index, list) => {
		const update = { ...turn };

		if (index === 0) {
			update.name = `(${update.name}`;
		} else if (list.length === index + 1) {
			update.name = `${update.name})`;
		}

		return update;
	});
};
