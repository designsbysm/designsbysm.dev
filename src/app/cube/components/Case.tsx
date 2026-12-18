import Figure from "@/app/cube/components/Figure";
import { algorithmAddBrackets } from "@/app/cube/lib/algorithm-add-brackets";
import type { Algorithm } from "@/app/cube/lib/types";

type ComponentProps = {
	algorithm: Algorithm[];
};

const Component = ({ algorithm }: ComponentProps) => (
	<div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:md:grid-cols-6">
		{algorithm.flatMap(algorithmAddBrackets).map((turn, index) => (
			<Figure
				algorithm={turn.name}
				// biome-ignore lint/suspicious/noArrayIndexKey: possible duplicates
				key={`${turn.name}-${index}`}
				svg={turn.svg}
			/>
		))}
	</div>
);

export default Component;
