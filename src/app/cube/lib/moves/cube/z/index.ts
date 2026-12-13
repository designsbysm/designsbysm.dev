import { generateSlice } from "@/app/cube/lib/generate-slice";
import halfSVG from "./half.svg";
import primeSVG from "./prime.svg";
import quarterSVG from "./quarter.svg";

export const z = generateSlice({ halfSVG, notation: "Z", primeSVG, quarterSVG });
