import { face } from "@/app/cube/lib/moves/face";
import type { Case, Step } from "@/app/cube/lib/types";
import lastImg from "./last.svg";

const last: Case = {
	algorithm: [
		[face.r.prime, face.u.quarter, face.r.prime],
		face.d.half,
		[face.r.quarter, face.u.prime, face.r.prime],
		face.d.half,
		face.r.half,
	],
	key: "last",
	name: "Last",
	svg: lastImg,
};

export const basic: Step = {
	cases: [last],
	key: "Basic",
	name: "Basic",
};
