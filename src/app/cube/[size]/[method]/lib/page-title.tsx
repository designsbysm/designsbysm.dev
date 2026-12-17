import type { Metadata } from "next";

type FunctionProps = {
	method: string;
	size: string;
};

export const pageTitle = ({ method, size }: FunctionProps) => {
	let title = "Method";

	switch (`${size} ${method}`) {
		case "2x2 intermediate":
			title = "2x2 Intermediate";
			break;
		case "2x2 ortega":
			title = "2x2 Ortega";
			break;
		case "3x3 4lll":
			title = "3x3 4LLL";
			break;
		case "3x3 roux":
			title = "3x3 Roux";
			break;
	}

	return title;
};
