/// <reference lib="webworker" />
import {
	NetworkFirst,
	type PrecacheEntry,
	type RuntimeCaching,
	Serwist,
	type SerwistGlobalConfig,
	StaleWhileRevalidate,
} from "serwist";

declare global {
	interface WorkerGlobalScope extends SerwistGlobalConfig {
		__SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
	}
}

declare const self: ServiceWorkerGlobalScope;

const runtimeCaching: RuntimeCaching[] = [
	{
		handler: new NetworkFirst({
			cacheName: "pages",
			networkTimeoutSeconds: 3,
		}),
		matcher: ({ request }) => request.mode === "navigate",
	},
	{
		handler: new StaleWhileRevalidate({
			cacheName: "next-static",
		}),
		matcher: ({ url }) => url.pathname.startsWith("/_next/static/"),
	},
];

const serwist = new Serwist({
	clientsClaim: true,
	fallbacks: {
		entries: [],
	},
	navigationPreload: true,
	precacheEntries: self.__SW_MANIFEST,
	precacheOptions: {
		cleanupOutdatedCaches: true,
		ignoreURLParametersMatching: [/.*/],
	},
	runtimeCaching,
	skipWaiting: true,
});

const urlsToCache = ["/"] as const;

self.addEventListener("install", (event) => {
	event.waitUntil(
		Promise.all(
			urlsToCache.map((entry) => {
				const request = serwist.handleRequest({
					event,
					request: new Request(entry),
				});
				return request;
			}),
		),
	);
});

serwist.addEventListeners();
