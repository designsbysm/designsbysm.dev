import { face } from "@/app/cube/lib/moves/face";
import type { Case, Cases } from "@/app/cube/lib/types";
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
	name: "U Diagonal",
	svg: uDiagonalImg,
};

const ubdDiagonal: Case = {
	algorithm: [face.r.half, face.f.half, face.r.half],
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
	name: "UR",
	svg: urImg,
};

export const pbl: Cases = {
	cases: [ur, uDiagonal, ubdb, udDiagonal, ubdDiagonal],
	name: "PBL Cases",
};
