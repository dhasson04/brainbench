// Entity frontmatter schema + parser. Every file in the corpus has a YAML
// frontmatter block describing what kind of entity it is, when it was
// created/updated, and where the facts came from. Strict on required fields
// so the validator can catch authoring mistakes before they pollute the corpus,
// tolerant of unknown extra fields so future schema additions don't require
// a rewrite.
//
// `parseEntity` throws on invalid input (use it when you control the source).
// `tryParseEntity` returns `{ error }` (use it when walking a directory of
// files of varying provenance — e.g. the validator).

import matter from "gray-matter";

export type EntityType =
	| "person"
	| "company"
	| "project"
	| "decision"
	| "meeting"
	| "concept"
	| "process"
	| "policy"
	| "metric";

const ENTITY_TYPES: ReadonlySet<EntityType> = new Set([
	"person",
	"company",
	"project",
	"decision",
	"meeting",
	"concept",
	"process",
	"policy",
	"metric",
]);

export type EntitySource = {
	source_type: string;
	source_id: string;
	weight: number;
};

export type EntityFrontmatter = {
	name: string;
	aliases?: string[];
	type: EntityType;
	description: string;
	created: string;
	last_updated: string;
	sources?: EntitySource[];
	[extra: string]: unknown;
};

export type ParsedEntity = {
	frontmatter: EntityFrontmatter;
	body: string;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function parseEntity(raw: string): ParsedEntity {
	const r = tryParseEntity(raw);
	if ("error" in r) throw new Error(r.error);
	return r;
}

export function tryParseEntity(raw: string): ParsedEntity | { error: string } {
	let parsed: matter.GrayMatterFile<string>;
	try {
		parsed = matter(raw);
	} catch (err) {
		return { error: `Malformed frontmatter YAML: ${(err as Error).message}` };
	}

	const fm = parsed.data as Record<string, unknown>;
	if (!fm || Object.keys(fm).length === 0) {
		return { error: "Missing frontmatter (no `---` block found)" };
	}

	for (const field of ["created", "last_updated"] as const) {
		if (fm[field] instanceof Date) {
			fm[field] = (fm[field] as Date).toISOString().slice(0, 10);
		}
	}

	for (const field of ["name", "type", "description", "created", "last_updated"] as const) {
		if (typeof fm[field] !== "string" || (fm[field] as string).trim() === "") {
			return { error: `Missing or empty required field: ${field}` };
		}
	}

	const type = fm.type as string;
	if (!ENTITY_TYPES.has(type as EntityType)) {
		return {
			error: `Invalid type: ${type}. Must be one of ${[...ENTITY_TYPES].join(", ")}`,
		};
	}

	const created = fm.created as string;
	if (!ISO_DATE.test(created)) {
		return { error: `Invalid created date: ${created}. Expected YYYY-MM-DD` };
	}

	const lastUpdated = fm.last_updated as string;
	if (!ISO_DATE.test(lastUpdated)) {
		return { error: `Invalid last_updated date: ${lastUpdated}. Expected YYYY-MM-DD` };
	}

	return {
		frontmatter: fm as EntityFrontmatter,
		body: parsed.content,
	};
}
