import { describe, expect, test } from "bun:test";
import { dedupeSlug, slugify, targetPath } from "./slug";

describe("slugify", () => {
	test("lowercases and hyphenates", () => {
		expect(slugify("Daniel Hasson")).toBe("daniel-hasson");
	});

	test("collapses runs of whitespace and punctuation", () => {
		expect(slugify("Andreas  Müller!!  -- jr.")).toBe("andreas-muller-jr");
	});

	test("strips leading/trailing non-alphanumerics", () => {
		expect(slugify("---Athena Project---")).toBe("athena-project");
		expect(slugify("  ' Quote ' ")).toBe("quote");
	});

	test("normalizes unicode (Müller → muller)", () => {
		expect(slugify("Sørensen")).toBe("sorensen");
		expect(slugify("Müller-Schmidt")).toBe("muller-schmidt");
	});

	test("dates passed through unchanged when already valid", () => {
		expect(slugify("2026-04-30 — board meeting")).toBe("2026-04-30-board-meeting");
	});

	test("never produces an empty slug — fallback for pathological inputs", () => {
		expect(slugify("!!!")).toBe("entity");
		expect(slugify("")).toBe("entity");
	});

	test("matches the validator's slug regex", () => {
		const slugRegex = /^[a-z0-9][a-z0-9_-]*$/;
		const inputs = [
			"Daniel Hasson",
			"Andreas Müller",
			"Crestwood Legal",
			"RFI Flow v2",
			"2026-04-30",
		];
		for (const input of inputs) {
			expect(slugify(input)).toMatch(slugRegex);
		}
	});
});

describe("dedupeSlug", () => {
	test("returns base when not in use", () => {
		expect(dedupeSlug("daniel", new Set())).toBe("daniel");
	});

	test("appends -2 when base is taken", () => {
		expect(dedupeSlug("daniel", new Set(["daniel"]))).toBe("daniel-2");
	});

	test("increments past collisions", () => {
		expect(dedupeSlug("daniel", new Set(["daniel", "daniel-2", "daniel-3"]))).toBe("daniel-4");
	});
});

describe("targetPath", () => {
	test("simple entity types live under <type>/<slug>.md", () => {
		expect(targetPath({ type: "person", slug: "daniel" })).toBe("people/daniel.md");
		expect(targetPath({ type: "company", slug: "crestwood" })).toBe("companies/crestwood.md");
		expect(targetPath({ type: "concept", slug: "rfi-flow" })).toBe("concepts/rfi-flow.md");
	});

	test("decisions and meetings get date prefix in slug, not in path segments", () => {
		expect(targetPath({ type: "decision", slug: "2026-04-05-microservices-pivot" })).toBe(
			"decisions/2026-04-05-microservices-pivot.md",
		);
		expect(targetPath({ type: "meeting", slug: "2026-04-30-prosus" })).toBe(
			"meetings/2026-04-30-prosus.md",
		);
	});

	test("project subfiles nest under projects/<project-slug>/", () => {
		expect(targetPath({ type: "meeting", slug: "2026-04-15-status", projectSlug: "athena" })).toBe(
			"projects/athena/meetings/2026-04-15-status.md",
		);
		expect(targetPath({ type: "decision", slug: "2026-04-05-pivot", projectSlug: "athena" })).toBe(
			"projects/athena/decisions/2026-04-05-pivot.md",
		);
	});

	test("metric monthly snapshots nest under metrics/<metric-slug>/", () => {
		expect(targetPath({ type: "metric", slug: "arr", monthSnapshot: "2026-03" })).toBe(
			"metrics/arr/2026-03.md",
		);
	});
});
