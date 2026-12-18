"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Figure from "@/app/cube/components/Figure";
import FigureGrid from "@/app/cube/components/FigureGrid";
import StepName from "@/app/cube/components/StepName";
import { algorithmString } from "@/app/cube/lib/algorithm-string";
import type { Step } from "@/app/cube/lib/types";

type ComponentProps = {
	steps: Step[];
};

const Component = ({ steps }: ComponentProps) => {
	const path = usePathname();

	return steps.map((step) => (
		<div className="mb-10" key={step.key}>
			<StepName>{step.name}</StepName>
			<FigureGrid>
				{step.cases.map((theCase) => (
					<Link href={`${path}/${step.key}/${theCase.key}`} key={theCase.key}>
						<Figure
							algorithm={algorithmString(theCase.algorithm)}
							name={theCase.name}
							svg={theCase.svg}
						/>
					</Link>
				))}
			</FigureGrid>
		</div>
	));
};

export default Component;
