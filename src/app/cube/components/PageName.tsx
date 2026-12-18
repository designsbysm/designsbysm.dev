import type React from "react";

type ComponentProps = {
	children: React.ReactNode;
};

const Component = ({ children }: ComponentProps) => (
	<h2 className="mb-8 text-3xl font-extrabold">{children}</h2>
);

export default Component;
