import { face } from "@/app/cube/lib/moves/face";
import { wide } from "@/app/cube/lib/moves/wide";
import type { Case, Step } from "@/app/cube/lib/types";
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
	key: "antisune",
	name: "Antisune",
	svg: antisuneImg,
};

const bowtie: Case = {
	algorithm: [
		face.f.prime,
		[wide.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		[wide.r.prime, face.f.quarter, face.r.quarter],
	],
	key: "bowtie",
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
	key: "cross",
	name: "Cross",
	svg: crossImg,
};

const hammerhead: Case = {
	algorithm: [
		[wide.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		[wide.r.prime, face.f.quarter, face.r.quarter],
		face.f.prime,
	],
	key: "hammerhead",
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
	key: "headlights",
	name: "Headlights",
	svg: headlightsImg,
};

const sune: Case = {
	algorithm: [
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.quarter],
		[face.r.quarter, face.u.half, face.r.prime],
	],
	key: "sune",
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
	key: "wheel",
	name: "Wheel",
	svg: wheelImg,
};

export const cornerOLL: Step = {
	cases: [sune, antisune, cross, wheel, headlights, hammerhead, bowtie],
	key: "corner-oll",
	name: "OLL Corner Cases",
};
