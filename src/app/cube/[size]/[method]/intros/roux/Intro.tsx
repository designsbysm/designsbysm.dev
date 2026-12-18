import Figure from "@/app/cube/components/Figure";
import StepName from "@/app/cube/components/StepName";
import cmllImg from "./cmll.svg";
import fbImg from "./fb.svg";
import lseImg from "./lse.svg";
import sbImg from "./sb.svg";

const Component = () => (
	<div>
		<StepName>Summary</StepName>
		<ol className="mb-8 list-decimal pl-6">
			<li>
				First Block (FB): With yellow on the top, build a 1x2x3 block on the lower blue (left) face.
			</li>
			<li>
				Second Block (SB): Build the matching 1x2x3 block on the lower green (right) face, keeping
				the middle (M) slice free.
			</li>
			<li>
				Corners of the Last Layer (CMLL): Solve all four top-layer corners while ignoring the middle
				slices using the OLL and PLL cases below.
			</li>
			<li>
				Last Six Edges (LSE): Orient the remaining EO edges cases, solve the LR edges cases, and
				finish the M-slice centers/edges EP cases from below.
			</li>
		</ol>
		<div className="mb-10 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:md:grid-cols-6">
			<Figure name="First Block (FB)" svg={fbImg} />
			<Figure name="Second Block (SB)" svg={sbImg} />
			<Figure name="Corners of the Last Layer (CMLL)" svg={cmllImg} />
			<Figure name="Last Six Edges (LSE)" svg={lseImg} />
		</div>
	</div>
);

export default Component;
