"use client";

import hsl2hex from "hsl-to-hex";
import type { Metadata } from "next";
import { useEffect, useState } from "react";

export const metadata: Metadata = {
	title: "Hue",
};

const Color = () => {
	const [hue, setHue] = useState(180);
	const [saturation] = useState(50);
	const [lightness, setLightness] = useState(50);
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		const handleMouseMove = (event: MouseEvent) => {
			const x = event.clientX;
			const y = event.clientY;
			const { innerWidth: width, innerHeight: height } = window;

			setHue(Math.floor((x / width) * 360));
			setLightness(Math.floor((y / height) * 100));
		};

		window.addEventListener("mousemove", handleMouseMove);

		return () => {
			window.removeEventListener("mousemove", handleMouseMove);
		};
	}, []);

	const hex = hsl2hex(hue, saturation, lightness);

	return (
		<button
			className="fixed inset-0 flex items-center justify-center"
			onClick={async () => {
				await navigator.clipboard.writeText(hex);
				setCopied(true);
				setTimeout(() => setCopied(false), 1000);
			}}
			style={{ backgroundColor: `hsl(${hue}, ${saturation}%, ${lightness}%)` }}
			type="button"
		>
			<div className="bg-background/50 text-foreground rounded-lg p-8">
				{copied ? "Copied" : hex}
			</div>
		</button>
	);
};

export default Color;
