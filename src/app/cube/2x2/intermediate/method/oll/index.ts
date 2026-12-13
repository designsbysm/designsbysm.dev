import { face } from "@/app/cube/lib/moves/face";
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
		face.f.quarter,
		face.r.quarter,
		face.u.prime,
		[face.r.prime, face.u.prime, face.r.quarter, face.u.quarter],
		face.r.prime,
		face.f.prime,
	],
	name: "Bowtie",
	svg: bowtieImg,
};

const cross: Case = {
	algorithm: [face.r.half, face.u.half, face.r.prime, face.u.half, face.r.half],
	name: "Cross",
	svg: crossImg,
};

const hammerhead: Case = {
	algorithm: [
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		[face.r.prime, face.f.quarter, face.r.quarter, face.f.prime],
	],
	name: "Hammerhead",
	svg: hammerheadImg,
};

const headlights: Case = {
	algorithm: [
		face.f.quarter,
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		face.f.prime,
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
		face.f.quarter,
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		[face.r.quarter, face.u.quarter, face.r.prime, face.u.prime],
		face.f.prime,
	],
	name: "Wheel",
	svg: wheelImg,
};

export const oll: Cases = {
	cases: [sune, antisune, cross, wheel, hammerhead, headlights, bowtie],
	name: "OLL Cases",
};
