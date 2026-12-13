import { face } from "@/app/cube/lib/moves/face";
import type { Case, Cases } from "@/app/cube/lib/types";
import hPermImg from "./h-perm.svg";
import uPermCCWImg from "./u-perm-ccw.svg";
import uPermCWImg from "./u-perm-cw.svg";
import zPermImg from "./z-perm.svg";

const hPerm: Case = {
	algorithm: [
		face.m.half,
		[face.u.quarter, face.m.half, face.u.half, face.m.half],
		face.u.quarter,
		face.m.half,
	],
	name: "H Prem",
	svg: hPermImg,
};

const uPermCCW: Case = {
	algorithm: [
		face.f.half,
		[face.u.prime, face.m.quarter, face.u.half, face.m.prime],
		face.u.prime,
		face.f.half,
	],
	name: "U Perm [CCW]",
	svg: uPermCCWImg,
};

const uPermCW: Case = {
	algorithm: [
		face.f.half,
		[face.u.quarter, face.m.quarter, face.u.half, face.m.prime],
		face.u.quarter,
		face.f.half,
	],
	name: "U Prem [CW]",
	svg: uPermCWImg,
};

const zPerm: Case = {
	algorithm: [
		face.m.prime,
		[face.u.quarter, face.m.half, face.u.quarter, face.m.half],
		[face.u.quarter, face.m.prime, face.u.half, face.m.half],
	],
	name: "Z Perm",
	svg: zPermImg,
};

export const edgePLL: Cases = {
	cases: [uPermCW, uPermCCW, hPerm, zPerm],
	name: "PLL Edge Cases",
};
