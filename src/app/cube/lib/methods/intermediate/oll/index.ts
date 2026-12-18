import { face } from "@/app/cube/lib/moves/face";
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
		face.f.quarter,
		face.r.quarter,
		face.u.prime,
		[face.r.prime, face.u.prime, face.r.quarter, face.u.quarter],
		face.r.prime,
		face.f.prime,
	],
	key: "bowtie",
	name: "Bowtie",
	svg: bowtieImg,
};

const cross: Case = {
	algorithm: [face.r.half, face.u.half, face.r.prime, face.u.half, face.r.half],
	key: "cross",
	name: "Cross",
	svg: crossImg,
};

const hammerhead: Case = {
	algorithm: [
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		[face.r.prime, face.f.quarter, face.r.quarter, face.f.prime],
	],
	key: "hammerhead",
	name: "Hammerhead",
	svg: hammerheadImg,
};

const headlights: Case = {
	algorithm: [
		face.f.quarter,
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		face.f.prime,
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
		face.f.quarter,
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		face.f.prime,
	],
	key: "wheel",
	name: "Wheel",
	svg: wheelImg,
};

export const oll: Step = {
	cases: [sune, antisune, cross, wheel, hammerhead, headlights, bowtie],
	key: "oll",
	name: "OLL Cases",
};
