import algorithmAddGroupTags from "./algorithmAddGroupTags";

export default (algorithm) => {
	if (!algorithm) {
		return "";
	}

	return algorithm
		.flatMap(algorithmAddGroupTags)
		.map((item) => item.name || item)
		.join(" ")
		.replace(/\( /g, "(")
		.replace(/ \)/g, ")");
};
