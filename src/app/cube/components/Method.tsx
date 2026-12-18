import Link from "next/link";
import Figure from "@/app/cube/components/Figure";
import StepName from "@/app/cube/components/StepName";
import { algorithmString } from "@/app/cube/lib/algorithm-string";
import type { Step } from "@/app/cube/lib/types";

type ComponentProps = {
	currentPath: string;
	steps: Step[];
};

const Component = ({ currentPath, steps }: ComponentProps) =>
	steps.map((step) => (
		<div className="mb-10" key={step.key}>
			<StepName>{step.name}</StepName>
			<div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:md:grid-cols-6">
				{step.cases.map((theCase) => (
					<Link href={`${currentPath}/${step.key}/${theCase.key}`} key={theCase.key}>
						<Figure
							algorithm={algorithmString(theCase.algorithm)}
							name={theCase.name}
							svg={theCase.svg}
						/>
					</Link>
				))}
			</div>
		</div>
	));

export default Component;
