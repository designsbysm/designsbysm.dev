import Figure from "@/app/cube/components/Figure";
import StepName from "@/app/cube/components/StepName";
import { algorithmString } from "@/app/cube/lib/algorithm-string";
import type { Cases } from "@/app/cube/lib/types";

type ComponentProps = {
	method: Cases[];
};

const Component = ({ method }: ComponentProps) =>
	method.map((step) => (
		<div className="mb-10" key={step.name}>
			<StepName>{step.name}</StepName>
			<div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:md:grid-cols-6">
				{step.cases.map((c) => (
					<Figure algorithm={algorithmString(c.algorithm)} key={c.name} name={c.name} svg={c.svg} />
				))}
			</div>
		</div>
	));

export default Component;
