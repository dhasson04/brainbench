// Slug + target-path utilities. Slugs are filename-as-identity per
// RESOLVER.md — lowercase, hyphens only, must start with alphanumeric,
// matches /^[a-z0-9][a-z0-9_-]*$/. Target paths follow the directory
// structure documented in seed/AGENTS.md.

import type { EntityType } from "../../lib/entity";

const FALLBACK_SLUG = "entity";

// Latin characters that don't decompose via NFD — must be mapped explicitly.
const PRECOMPOSED_MAP: Record<string, string> = {
	ø: "o",
	Ø: "o",
	æ: "ae",
	Æ: "ae",
	œ: "oe",
	Œ: "oe",
	ß: "ss",
	þ: "th",
	Þ: "th",
	đ: "d",
	Đ: "d",
};

export function slugify(name: string): string {
	const expanded = name.replace(/[øØæÆœŒßþÞđĐ]/g, (c) => PRECOMPOSED_MAP[c] ?? c);
	const normalized = expanded
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
	return normalized.length === 0 ? FALLBACK_SLUG : normalized;
}

export function dedupeSlug(base: string, used: Set<string>): string {
	if (!used.has(base)) return base;
	let n = 2;
	while (used.has(`${base}-${n}`)) n++;
	return `${base}-${n}`;
}

export type TargetPathInput = {
	type: EntityType;
	slug: string;
	projectSlug?: string;
	monthSnapshot?: string;
};

const TYPE_DIR: Record<EntityType, string> = {
	person: "people",
	company: "companies",
	project: "projects",
	decision: "decisions",
	meeting: "meetings",
	concept: "concepts",
	process: "processes",
	policy: "policies",
	metric: "metrics",
};

export function targetPath(input: TargetPathInput): string {
	if (input.projectSlug) {
		const subdir = TYPE_DIR[input.type];
		return `projects/${input.projectSlug}/${subdir}/${input.slug}.md`;
	}
	if (input.type === "metric" && input.monthSnapshot) {
		return `metrics/${input.slug}/${input.monthSnapshot}.md`;
	}
	return `${TYPE_DIR[input.type]}/${input.slug}.md`;
}
