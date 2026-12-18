import type { StaticImageData } from "next/image";

// Move Types
export type Turn = {
	name: string;
	svg: StaticImageData;
};

export type Slice = Record<"any" | "half" | "prime" | "quarter", Turn>;

export type Category = Record<string, Slice>;

export type Algorithm = Turn | Turn[];

// Method Types
export type Case = {
	algorithm: Algorithm[];
	key: string;
	name: string;
	svg: StaticImageData;
};

export type Step = {
	cases: Case[];
	key: string;
	name: string;
};

export type Method = {
	key: string;
	name: string;
	size: string;
	steps: Step[];
};
