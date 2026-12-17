import { face } from "@/app/cube/lib/moves/face";
import type { Case, Cases } from "@/app/cube/lib/types";
import barsImg from "./bars.svg";
import columnsImg from "./columns.svg";
import cycleImg from "./cycle.svg";
import dotsImg from "./dots.svg";

const bars: Case = {
	algorithm: [face.m.half, [face.u.half, face.m.half, face.u.half]],
	name: "Bars",
	svg: barsImg,
};

const columns: Case = {
	algorithm: [face.m.prime, [face.u.half, face.m.half, face.u.half], face.m.prime],
	name: "Columns",
	svg: columnsImg,
};

const cycle: Case = {
	algorithm: [[face.u.half, face.m.quarter, face.u.half]],
	name: "Cycle",
	svg: cycleImg,
};

const dots: Case = {
	algorithm: [face.e.half, face.m.quarter, face.e.half, face.m.prime],
	name: "Dots",
	svg: dotsImg,
};

export const ep: Cases = {
	cases: [bars, columns, dots, cycle],
	name: "EP Cases",
};
