import { face } from "@/app/cube/lib/moves/face";
import type { Case, Step } from "@/app/cube/lib/types";
import uDiagonalImg from "./u-diagonal.svg";
import udDiagonalImg from "./u+d-diagonal.svg";
import ubdDiagonalImg from "./ub+d-diagonal.svg";
import ubdbImg from "./ub+db.svg";
import urImg from "./ur.svg";

const udDiagonal: Case = {
	algorithm: [
		[face.r.quarter, face.u.prime, face.r.quarter],
		face.f.half,
		[face.r.prime, face.u.quarter, face.r.prime],
	],
	key: "u+d-diagonals",
	name: "U & D Diagonals",
	svg: udDiagonalImg,
};

const uDiagonal: Case = {
	algorithm: [
		[face.r.quarter, face.u.prime, face.r.prime, face.u.prime],
		face.f.half,
		[face.u.prime, face.r.quarter, face.u.quarter, face.r.prime],
		face.d.quarter,
		face.r.half,
	],
	key: "u-diagonal",
	name: "U Diagonal",
	svg: uDiagonalImg,
};

const ubdDiagonal: Case = {
	algorithm: [face.r.half, face.f.half, face.r.half],
	key: "ub+d-diagonal",
	name: "UB & D Diagonal",
	svg: ubdDiagonalImg,
};

const ubdb: Case = {
	algorithm: [
		face.r.half,
		face.u.prime,
		face.b.half,
		[face.u.half, face.r.half, face.u.prime, face.r.half],
	],
	key: "ub+db",
	name: "UB & DB",
	svg: ubdbImg,
};

const ur: Case = {
	algorithm: [
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		face.r.prime,
		face.f.quarter,
		face.r.half,
		face.u.prime,
		[face.r.prime, face.u.prime, face.r.quarter, face.u.quarter],
		face.r.prime,
		face.f.prime,
	],
	key: "ur",
	name: "UR",
	svg: urImg,
};

export const pbl: Step = {
	cases: [ur, uDiagonal, ubdb, udDiagonal, ubdDiagonal],
	key: "pbl",
	name: "PBL Cases",
};
