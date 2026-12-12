import Row from "@/components/Row";
import { type Grid, NUMBER_OF_ROWS } from "@/lib/types";

type ComponentProps = {
	grid: Grid;
};

const Component = ({ grid }: ComponentProps) => (
	<div className={`grid h-full grid-flow-row grid-rows-${NUMBER_OF_ROWS}`}>
		{grid.map((row, index) => (
			// biome-ignore lint/suspicious/noArrayIndexKey: items will never be reordered or filtered
			<Row key={index} row={row} />
		))}
	</div>
);

export default Component;
