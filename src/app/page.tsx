"use client";

import { useEffect, useState } from "react";
import Grid from "@/components/Grid";
import { addWordsGrid } from "@/lib/add-words-grid";
import { getWordList } from "@/lib/get-word-list";
import { gridEmpty } from "@/lib/grid-empty";
import { gridFallbacks } from "@/lib/grid-fallbacks";
import { NUMBER_OF_COLUMNS, NUMBER_OF_ROWS } from "@/lib/types";

const Page = () => {
	const [now, setNow] = useState<Date>(new Date());
	const [grid, setGrid] = useState(() =>
		gridEmpty({ columns: NUMBER_OF_COLUMNS, rows: NUMBER_OF_ROWS }),
	);

	useEffect(() => {
		setGrid((currentGrid) => gridFallbacks(currentGrid));
	}, []);

	useEffect(() => {
		const hours = now.getHours();
		const minutes = now.getMinutes();
		const words = getWordList(hours, minutes);

		setGrid((currentGrid) => addWordsGrid(currentGrid, words));
	}, [now]);

	useEffect(() => {
		const intervalId = setInterval(() => setNow(new Date()), 6000);

		return () => clearInterval(intervalId);
	}, []);

	return (
		<div className="grid min-h-screen place-items-center">
			<div className="size-[90vmin]">
				<Grid grid={grid} />
			</div>
		</div>
	);
};

export default Page;
