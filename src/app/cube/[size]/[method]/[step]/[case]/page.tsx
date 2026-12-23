import { notFound } from "next/navigation";
import Case from "@/app/cube/components/Case";
import CaseNavigation from "@/app/cube/components/CaseNavigation";
import { methods } from "@/app/cube/lib/methods";

const Page = async ({ params }: PageProps<"/cube/[size]/[method]/[step]/[case]">) => {
	const { size: sizeParam, method: methodParam, step: stepParam, case: caseParam } = await params;
	const step = methods
		.find((m) => m.key === `${sizeParam}/${methodParam}`)
		?.steps.find((step) => step.key === stepParam);
	const theCase = step?.cases.find((theCase) => theCase.key === caseParam);

	if (!theCase) {
		notFound();
	}

	return (
		<>
			<div className="pt-4 pb-8 sm:pt-0">
				<CaseNavigation>{`${step?.name} / ${theCase.name}`}</CaseNavigation>
			</div>
			<Case algorithm={theCase.algorithm} />
		</>
	);
};

export default Page;
