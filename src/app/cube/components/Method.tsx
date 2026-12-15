import Image from "next/image";
import CaseAlgorithm from "@/app/cube/components/CaseAlgorithm";
import CaseName from "@/app/cube/components/CaseName";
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
					<div className="flex flex-col gap-2" key={c.name}>
						<Image
							alt={c.name}
							className="h-auto w-full"
							height={c.svg.height}
							src={c.svg.src}
							width={c.svg.width}
						/>
						<CaseName>{c.name}</CaseName>
						<CaseAlgorithm>{algorithmString(c.algorithm)}</CaseAlgorithm>
					</div>
				))}
			</div>
		</div>
	));

export default Component;
