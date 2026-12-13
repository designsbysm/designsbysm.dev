import { face } from "@/app/cube/lib/moves/face";
import type { Case, Cases } from "@/app/cube/lib/types";
import onebOnetBackImg from "./1b+1t-back.svg";
import onebOnetFrontImg from "./1b+1t-front.svg";
import twobImg from "./2b.svg";
import twotImg from "./2t.svg";

const oneBoneTBack: Case = {
	algorithm: [face.m.quarter, face.u.half, face.m.quarter, [face.u.any, face.m.half, face.u.any]],
	name: "1B & 1T [Back]",
	svg: onebOnetBackImg,
};

const oneBoneTFront: Case = {
	algorithm: [face.m.prime, face.u.half, face.m.prime, [face.u.any, face.m.half, face.u.any]],
	name: "1B & 1T [Front]",
	svg: onebOnetFrontImg,
};

const twoB: Case = {
	algorithm: [[face.u.any, face.m.half, face.u.any]],
	name: "2B",
	svg: twobImg,
};

const twoT: Case = {
	algorithm: [
		face.m.half,
		[face.u.any, face.m.prime, face.u.half],
		face.m.quarter,
		[face.u.any, face.m.half, face.u.any],
	],
	name: "2T",
	svg: twotImg,
};

export const lr: Cases = {
	cases: [twoB, oneBoneTFront, oneBoneTBack, twoT],
	name: "LR Cases",
};
