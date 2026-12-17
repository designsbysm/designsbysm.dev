import { face } from "@/app/cube/lib/moves/face";
import { wide } from "@/app/cube/lib/moves/wide";
import type { Case, Cases } from "@/app/cube/lib/types";
import barImg from "./bar.svg";
import dotImg from "./dot.svg";
import ellImg from "./ell.svg";

const bar: Case = {
	algorithm: [
		face.f.quarter,
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		face.f.prime,
	],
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
	name: "Dot",
	svg: dotImg,
};

const ell: Case = {
	algorithm: [
		face.f.quarter,
		[face.u.quarter, face.r.quarter, face.u.prime, face.r.prime],
		face.f.prime,
	],
	name: "Ell",
	svg: ellImg,
};

export const edgeOLL: Cases = {
	cases: [bar, ell, dot],
	name: "OLL Edge Cases",
};
