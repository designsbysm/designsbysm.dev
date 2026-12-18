"use client";

import { redirect, useRouter } from "next/navigation";
import { methods } from "@/app/cube/lib/methods";

const Page = () => {
	const router = useRouter();
	const current = methods.at(0);
	if (!current) {
		router.back();
		return;
	}

	redirect(`/cube/${current.key}`);
};

export default Page;
