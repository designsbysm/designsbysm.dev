import Figure from "@/app/cube/components/Figure";
import FigureGrid from "@/app/cube/components/FigureGrid";
import { algorithmAddBrackets } from "@/app/cube/lib/algorithm-add-brackets";
import type { Algorithm } from "@/app/cube/lib/types";

type ComponentProps = {
	algorithm: Algorithm[];
};

const Component = ({ algorithm }: ComponentProps) => (
	<FigureGrid>
		{algorithm.flatMap(algorithmAddBrackets).map((turn, index) => (
			<Figure
				algorithm={turn.name}
				// biome-ignore lint/suspicious/noArrayIndexKey: possible duplicates
				key={`${turn.name}-${index}`}
				svg={turn.svg}
			/>
		))}
	</FigureGrid>
);

export default Component;
