import Cell from "@/components/Cell";
import { NUMBER_OF_COLUMNS, type Row } from "@/lib/types";

type ComponentProps = {
	row: Row;
};

const Component = ({ row }: ComponentProps) => (
	<div className={`grid grid-flow-col grid-cols-${NUMBER_OF_COLUMNS}`}>
		{row.map((cell, index) => (
			// biome-ignore lint/suspicious/noArrayIndexKey: items will never be reordered or filtered
			<Cell cell={cell} key={index} />
		))}
	</div>
);

export default Component;
