import { face } from "@/app/cube/lib/moves/face";
import { wide } from "@/app/cube/lib/moves/wide";
import type { Case, Step } from "@/app/cube/lib/types";
import barImg from "./bar.svg";
import dotImg from "./dot.svg";
import ellImg from "./ell.svg";

const bar: Case = {
	algorithm: [
		face.f.quarter,
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		face.f.prime,
	],
	key: "bar",
	name: "Bar",
	svg: barImg,
};

const dot: Case = {
	algorithm: [
		face.f.quarter,
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		face.s.quarter,
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		wide.f.prime,
	],
	key: "dot",
	name: "Dot",
	svg: dotImg,
};

const ell: Case = {
	algorithm: [
		face.f.quarter,
		[face.u.quarter, face.r.quarter, face.u.prime, face.r.prime],
		face.f.prime,
	],
	key: "ell",
	name: "Ell",
	svg: ellImg,
};

export const edgeOLL: Step = {
	cases: [bar, ell, dot],
	key: "edge-oll",
	name: "OLL Edge Cases",
};
