import type React from "react";

type ComponentProps = {
	children: React.ReactNode;
};

const Component = ({ children }: ComponentProps) => (
	<h3 className="mb-4 border-b border-gray-300 text-2xl font-semibold">{children}</h3>
);

export default Component;
