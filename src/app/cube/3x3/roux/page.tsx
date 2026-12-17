import type { Metadata } from "next";
import Figure from "@/app/cube/components/Figure";
import Method from "@/app/cube/components/Method";
import { cornerOLL } from "../4lll/method/oll/corner";
import { cornerPLL } from "../4lll/method/pll/corner";
import cmllImg from "./assets/cmll.svg";
import fbImg from "./assets/fb.svg";
import lseImg from "./assets/lse.svg";
import sbImg from "./assets/sb.svg";
import { eo } from "./method/eo";
import { ep } from "./method/ep";
import { lr } from "./method/lr";

export const metadata: Metadata = {
	title: "3x3 Roux",
};

const method = [cornerOLL, cornerPLL, eo, lr, ep];

const Page = () => (
	<div>
		<h1>Steps</h1>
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
		<Method method={method} />
	</div>
);

export default Page;
