import { generateSlice } from "@/app/cube/lib/generate-slice";
import halfSVG from "./half.svg";
import primeSVG from "./prime.svg";
import quarterSVG from "./quarter.svg";

export const m = generateSlice({ halfSVG, notation: "M", primeSVG, quarterSVG });
