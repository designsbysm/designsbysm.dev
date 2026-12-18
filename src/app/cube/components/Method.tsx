import Figure from "@/app/cube/components/Figure";
import StepName from "@/app/cube/components/StepName";
import { algorithmString } from "@/app/cube/lib/algorithm-string";
import type { Step } from "@/app/cube/lib/types";

type ComponentProps = {
	steps: Step[];
};

const Component = ({ steps }: ComponentProps) =>
	steps.map((step) => (
		<div className="mb-10" key={step.key}>
			<StepName>{step.name}</StepName>
			<div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:md:grid-cols-6">
				{step.cases.map((theCase) => (
					<Figure
						algorithm={algorithmString(theCase.algorithm)}
						key={theCase.key}
						name={theCase.name}
						svg={theCase.svg}
					/>
				))}
			</div>
		</div>
	));

export default Component;
