import type React from "react";

type ComponentProps = {
	children: React.ReactNode;
};

const Component = ({ children }: ComponentProps) => (
	<h4 className="text-center text-sm font-semibold text-gray-500 uppercase">{children}</h4>
);

export default Component;
