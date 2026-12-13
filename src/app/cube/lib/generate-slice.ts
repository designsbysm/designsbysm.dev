import type { StaticImageData } from "next/image";
import type { Slice } from "@/app/cube/lib/types";

const any = (notation: string) => `${notation}*`;

const half = (notation: string) => `${notation}2`;

const prime = (notation: string) => `${notation}'`;

const quarter = (notation: string) => `${notation}`;

type FunctionProps = {
	halfSVG: StaticImageData;
	notation: string;
	primeSVG: StaticImageData;
	quarterSVG: StaticImageData;
};

export const generateSlice = ({
	halfSVG,
	notation,
	primeSVG,
	quarterSVG,
}: FunctionProps): Slice => ({
	any: {
		name: any(notation),
		svg: halfSVG,
	},
	half: {
		name: half(notation),
		svg: halfSVG,
	},
	prime: {
		name: prime(notation),
		svg: primeSVG,
	},
	quarter: {
		name: quarter(notation),
		svg: quarterSVG,
	},
});
