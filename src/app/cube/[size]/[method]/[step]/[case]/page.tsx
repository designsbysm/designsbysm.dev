import { notFound } from "next/navigation";
import Case from "@/app/cube/components/Case";
import CaseNavigation from "@/app/cube/components/CaseNavigation";
import { methods } from "@/app/cube/lib/methods";

const Page = async ({ params }: PageProps<"/cube/[size]/[method]/[step]/[case]">) => {
	const { size: sizeParam, method: methodParam, step: stepParam, case: caseParam } = await params;
	const method = methods.find((m) => m.size === sizeParam && m.key === methodParam);
	const step = method?.steps.find((step) => step.key === stepParam);
	const theCase = step?.cases.find((theCase) => theCase.key === caseParam);

	if (!theCase) {
		notFound();
	}

	return (
		<>
			<CaseNavigation>{`${step?.name} / ${theCase.name}`}</CaseNavigation>
			<Case algorithm={theCase.algorithm} />
		</>
	);
};

export default Page;
