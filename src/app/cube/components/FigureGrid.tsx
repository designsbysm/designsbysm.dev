import type React from "react";

type ComponentProps = {
	children: React.ReactNode;
};

const Component = ({ children }: ComponentProps) => (
	<div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:md:grid-cols-6">
		{children}
	</div>
);

export default Component;
