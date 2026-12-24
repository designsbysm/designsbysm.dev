"use client";

import { SerwistProvider } from "@serwist/turbopack/react";
import type React from "react";

type ComponentProps = {
	children: React.ReactNode;
};

const SerwistWrapper = ({ children }: ComponentProps) => (
	<SerwistProvider swUrl="/serwist/sw.js">{children}</SerwistProvider>
);

export default SerwistWrapper;
