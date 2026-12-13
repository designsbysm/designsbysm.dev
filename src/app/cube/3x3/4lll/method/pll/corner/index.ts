import { face } from "@/app/cube/lib/moves/face";
import type { Case, Cases } from "@/app/cube/lib/types";
import jPermImg from "./j-perm.svg";
import nPermImg from "./n-perm.svg";

const jPerm: Case = {
	algorithm: [
		[face.r.quarter, face.u.quarter, face.r.prime],
		face.f.prime,
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		face.r.prime,
		face.f.quarter,
		[face.r.half, face.u.prime, face.r.prime],
	],
	name: "J Perm",
	svg: jPermImg,
};

const nPerm: Case = {
	algorithm: [
		[face.r.prime, face.u.quarter, face.r.quarter, face.u.prime],
		face.r.prime,
		face.f.prime,
		face.u.prime,
		face.f.quarter,
		[face.r.quarter, face.u.quarter, face.r.prime],
		face.f.quarter,
		face.r.prime,
		face.f.prime,
		[face.r.quarter, face.u.prime, face.r.quarter],
	],
	name: "N Perm",
	svg: nPermImg,
};

export const cornerPLL: Cases = {
	cases: [jPerm, nPerm],
	name: "PLL Corner Cases",
};
