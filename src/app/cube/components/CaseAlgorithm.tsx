import type React from "react";

type ComponentProps = {
	children: React.ReactNode;
};

const Component = ({ children }: ComponentProps) => (
	<p className="text-center text-sm/4">{children}</p>
);

export default Component;
