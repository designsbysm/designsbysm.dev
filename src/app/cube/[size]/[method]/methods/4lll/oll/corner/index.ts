import { face } from "@/app/cube/lib/moves/face";
import { wide } from "@/app/cube/lib/moves/wide";
import type { Case, Cases } from "@/app/cube/lib/types";
import antisuneImg from "./antisune.svg";
import bowtieImg from "./bowtie.svg";
import crossImg from "./cross.svg";
import hammerheadImg from "./hammerhead.svg";
import headlightsImg from "./headlights.svg";
import suneImg from "./sune.svg";
import wheelImg from "./wheel.svg";

const antisune: Case = {
	algorithm: [
		[face.r.quarter, face.u.half, face.r.prime],
		[face.u.prime, face.r.quarter, face.u.prime, face.r.prime],
	],
	name: "Antisune",
	svg: antisuneImg,
};

const bowtie: Case = {
	algorithm: [
		face.f.prime,
		[wide.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		[wide.r.prime, face.f.quarter, face.r.quarter],
	],
	name: "Bowtie",
	svg: bowtieImg,
};

const cross: Case = {
	algorithm: [
		face.r.quarter,
		face.u.half,
		[face.r.prime, face.u.prime, face.r.quarter, face.u.quarter],
		[face.r.prime, face.u.prime, face.r.quarter, face.u.prime],
		face.r.prime,
	],
	name: "Cross",
	svg: crossImg,
};

const hammerhead: Case = {
	algorithm: [
		[wide.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		[wide.r.prime, face.f.quarter, face.r.quarter],
		face.f.prime,
	],
	name: "Hammerhead",
	svg: hammerheadImg,
};

const headlights: Case = {
	algorithm: [
		face.r.half,
		face.d.prime,
		[face.r.quarter, face.u.half, face.r.prime],
		face.d.quarter,
		[face.r.quarter, face.u.half, face.r.quarter],
	],
	name: "Headlights",
	svg: headlightsImg,
};

const sune: Case = {
	algorithm: [
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.quarter],
		[face.r.quarter, face.u.half, face.r.prime],
	],
	name: "Sune",
	svg: suneImg,
};

const wheel: Case = {
	algorithm: [
		face.r.quarter,
		face.u.half,
		[face.r.half, face.u.prime, face.r.half, face.u.prime],
		face.r.half,
		face.u.half,
		face.r.quarter,
	],
	name: "Wheel",
	svg: wheelImg,
};

export const cornerOLL: Cases = {
	cases: [sune, antisune, cross, wheel, headlights, hammerhead, bowtie],
	name: "OLL Corner Cases",
};
