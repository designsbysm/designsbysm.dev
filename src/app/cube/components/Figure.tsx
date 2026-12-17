import Image, { type StaticImageData } from "next/image";
import CaseAlgorithm from "@/app/cube/components/CaseAlgorithm";
import CaseName from "@/app/cube/components/CaseName";

type ComponentProps = {
	algorithm?: string;
	name: string;
	svg: StaticImageData;
};

const Component = ({ algorithm, name, svg }: ComponentProps) => (
	<div className="flex flex-col gap-2">
		<Image
			alt={name}
			className="h-auto w-full"
			height={svg.height}
			src={svg.src}
			width={svg.width}
		/>
		<CaseName>{name}</CaseName>
		<CaseAlgorithm>{algorithm}</CaseAlgorithm>
	</div>
);

export default Component;
