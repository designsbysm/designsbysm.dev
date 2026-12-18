import { face } from "@/app/cube/lib/moves/face";
import type { Case, Step } from "@/app/cube/lib/types";
import barsImg from "./bars.svg";
import columnsImg from "./columns.svg";
import cycleImg from "./cycle.svg";
import dotsImg from "./dots.svg";

const bars: Case = {
	algorithm: [face.m.half, [face.u.half, face.m.half, face.u.half]],
	key: "bars",
	name: "Bars",
	svg: barsImg,
};

const columns: Case = {
	algorithm: [face.m.prime, [face.u.half, face.m.half, face.u.half], face.m.prime],
	key: "columns",
	name: "Columns",
	svg: columnsImg,
};

const cycle: Case = {
	algorithm: [[face.u.half, face.m.quarter, face.u.half]],
	key: "cycle",
	name: "Cycle",
	svg: cycleImg,
};

const dots: Case = {
	algorithm: [face.e.half, face.m.quarter, face.e.half, face.m.prime],
	key: "dots",
	name: "Dots",
	svg: dotsImg,
};

export const ep: Step = {
	cases: [bars, columns, dots, cycle],
	key: "ep",
	name: "EP Cases",
};
