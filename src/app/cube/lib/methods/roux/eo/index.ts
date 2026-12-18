import { face } from "@/app/cube/lib/moves/face";
import { wide } from "@/app/cube/lib/moves/wide";
import type { Case, Step } from "@/app/cube/lib/types";
import onebOnetImg from "./1b+1t.svg";
import onetOnebImg from "./1t+1b.svg";
import twobImg from "./2b.svg";
import twotAdjacentImg from "./2t-adjacent.svg";
import twotOppositeImg from "./2t-opposite.svg";
import twotTwobAdjacentImg from "./2t+2b-adjacent.svg";
import twotTwobOppositeImg from "./2t+2b-opposite.svg";
import fourtImg from "./4t.svg";
import fourtTwobImg from "./4t+2b.svg";
import arrowImg from "./arrow.svg";

const arrow: Case = {
	algorithm: [[face.m.any, face.u.prime, face.m.prime]],
	key: "arrow",
	name: "Arrow",
	svg: arrowImg,
};

const fourT: Case = {
	algorithm: [
		[face.m.prime, face.u.half, face.m.prime],
		face.u.half,
		[face.m.prime, face.u.prime, face.m.prime],
	],
	key: "4t",
	name: "4T",
	svg: fourtImg,
};

const fourTtwoB: Case = {
	algorithm: [
		face.r.quarter,
		face.u.prime,
		wide.r.prime,
		face.u.prime,
		face.m.prime,
		face.u.quarter,
		wide.r.quarter,
		face.u.quarter,
		wide.r.prime,
	],
	key: "4t-2b",
	name: "4T & 2B",
	svg: fourtTwobImg,
};

const oneBoneT: Case = {
	algorithm: [
		[face.m.quarter, face.u.quarter, face.m.quarter],
		face.u.quarter,
		[face.m.prime, face.u.prime, face.m.prime],
	],
	key: "1b-1t",
	name: "1B & 1T",
	svg: onebOnetImg,
};

const oneToneB: Case = {
	algorithm: [
		[face.m.prime, face.u.prime, face.m.prime],
		face.u.prime,
		[face.m.quarter, face.u.prime, face.m.prime],
	],
	key: "1t-1b",
	name: "1T & 1B",
	svg: onetOnebImg,
};

const twoB: Case = {
	algorithm: [
		[face.m.prime, face.u.quarter, face.m.prime],
		face.u.prime,
		[face.m.quarter, face.u.prime, face.m.prime],
	],
	key: "2b",
	name: "2B",
	svg: twobImg,
};

const twoTAdjacent: Case = {
	algorithm: [
		[face.m.prime, face.u.quarter, face.m.prime],
		face.u.half,
		[face.m.prime, face.u.prime, face.m.prime],
	],
	key: "2t-adjacent",
	name: "2T [Adjacent]",
	svg: twotAdjacentImg,
};

const twoTOpposite: Case = {
	algorithm: [
		[face.m.prime, face.u.quarter, face.m.quarter],
		face.u.prime,
		[face.m.prime, face.u.prime, face.m.prime],
	],
	key: "2t-opposite",
	name: "2T [Opposite]",
	svg: twotOppositeImg,
};

const twoTtwoBAdjacent: Case = {
	algorithm: [face.m.half, face.u.prime, [face.m.prime, face.u.prime, face.m.prime]],
	key: "2t-2b-adjacent",
	name: "2T & 2B [Adjacent]",
	svg: twotTwobAdjacentImg,
};

const twoTtwoBOpposite: Case = {
	algorithm: [
		[face.m.prime, face.u.half, face.m.prime],
		face.u.half,
		[face.m.quarter, face.u.prime, face.m.prime],
	],
	key: "2t-2b-opposite",
	name: "2T & 2B [Opposite]",
	svg: twotTwobOppositeImg,
};

export const eo: Step = {
	cases: [
		arrow,
		twoTOpposite,
		twoTAdjacent,
		twoB,
		oneBoneT,
		oneToneB,
		twoTtwoBOpposite,
		twoTtwoBAdjacent,
		fourT,
		fourTtwoB,
	],
	key: "eo",
	name: "EO Cases",
};
