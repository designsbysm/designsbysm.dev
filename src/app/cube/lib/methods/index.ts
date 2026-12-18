import type { Method } from "@/app/cube/lib/types";
import { cornerOLL } from "./4lll/oll/corner";
import { edgeOLL } from "./4lll/oll/edge";
import { cornerPLL } from "./4lll/pll/corner";
import { edgePLL } from "./4lll/pll/edge";
import { basic } from "./intermediate/basic";
import { oll } from "./intermediate/oll";
import { pbl } from "./ortega/pbl";
import { eo } from "./roux/eo";
import { ep } from "./roux/ep";
import { lr } from "./roux/lr";

export const methods: Method[] = [
	{
		key: "roux",
		name: "3x3 Roux",
		size: "3x3",
		steps: [cornerOLL, cornerPLL, eo, lr, ep],
	},
	{
		key: "4lll",
		name: "3x3 4LLL",
		size: "3x3",
		steps: [edgeOLL, cornerOLL, cornerPLL, edgePLL],
	},
	{
		key: "intermediate",
		name: "2x2 Intermediate",
		size: "2x2",
		steps: [oll, basic],
	},
	{
		key: "ortega",
		name: "2x2 Ortega",
		size: "2x2",
		steps: [oll, pbl],
	},
];
