import { createSerwistRoute } from "@serwist/turbopack";

const revision = crypto.randomUUID();

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } = createSerwistRoute(
	{
		additionalPrecacheEntries: [{ revision, url: "/" }],
		swSrc: "src/app/serwist/sw.ts",
		useNativeEsbuild: true,
	},
);
