import type { StaticImageData } from "next/image";

export type Turn = {
	name: string;
	svg: StaticImageData;
};

export type Slice = Record<"any" | "half" | "prime" | "quarter", Turn>;

export type Category = Record<string, Slice>;

export type Step = Turn | Turn[];

export type Case = {
	algorithm: Step[];
	name: string;
	svg: StaticImageData;
};

export type Cases = {
	cases: Case[];
	name: string;
};
