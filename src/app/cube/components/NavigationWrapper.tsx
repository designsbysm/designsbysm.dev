import type React from "react";

type ComponentProps = {
	children: React.ReactNode;
};

const Component = ({ children }: ComponentProps) => {
	return (
		<div className="relative mb-8 rounded-md bg-gray-300 p-2 sm:rounded-t-none">{children}</div>
	);
};

export default Component;
