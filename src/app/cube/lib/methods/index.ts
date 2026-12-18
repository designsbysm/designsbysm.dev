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
		key: "3x3/roux",
		name: "3x3 Roux",
		steps: [cornerOLL, cornerPLL, eo, lr, ep],
	},
	{
		key: "3x3/4lll",
		name: "3x3 4LLL",
		steps: [edgeOLL, cornerOLL, cornerPLL, edgePLL],
	},
	{
		key: "2x2/intermediate",
		name: "2x2 Intermediate",
		steps: [oll, basic],
	},
	{
		key: "2x2/ortega",
		name: "2x2 Ortega",
		steps: [oll, pbl],
	},
];
