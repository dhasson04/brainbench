import { describe, expect, test } from "bun:test";
import { type Anchor, type AnchorIndex, buildExpansionMatrix } from "./matrix";

function anchor(slug: string, type: Anchor["type"], description = "x"): Anchor {
	return { slug, type, description, body: "" };
}

const SAMPLE_ANCHORS: AnchorIndex = {
	people: [anchor("daniel", "person"), anchor("andreas", "person")],
	companies: [anchor("crestwood", "company"), anchor("forge", "company")],
	projects: [anchor("athena", "project"), anchor("helix", "project")],
	decisions: [anchor("2025-11-12-pricing", "decision")],
	concepts: [anchor("rfi-flow", "concept")],
};

const SMALL_COUNTS = {
	meetingsPerPerson: 2,
	decisionsPerPerson: 1,
	statusSnapshotsPerProject: 3,
	adrsPerProject: 2,
	meetingsPerProject: 2,
	meetingsPerCompany: 2,
	refsPerConcept: 1,
	metricDefinitions: 2,
	monthlySnapshotsPerMetric: 2,
	allHandsCount: 2,
	boardMeetingCount: 1,
	crossFunctionalMeetingCount: 2,
	extraPeopleCount: 2,
	extraCompanyCount: 1,
	inboxCount: 2,
	archiveCount: 1,
};

describe("buildExpansionMatrix", () => {
	test("produces specs across every category", () => {
		const specs = buildExpansionMatrix({
			anchors: SAMPLE_ANCHORS,
			counts: SMALL_COUNTS,
			startDate: "2025-09-01",
			endDate: "2026-04-30",
		});

		const byType = specs.reduce<Record<string, number>>((acc, s) => {
			acc[s.targetType] = (acc[s.targetType] ?? 0) + 1;
			return acc;
		}, {});

		// 2 people × (2 meetings + 1 decision) = 6 person-bound
		// 2 projects × (3 status + 2 adrs + 2 meetings) = 14 project-bound (status uses meeting type)
		// 2 companies × 2 meetings = 4 company-bound
		// 1 concept × 1 ref = 1 (e.g. one decision about it)
		// 2 metric defs × (1 def + 2 monthly snaps) = 6
		// 2 all-hands + 1 board + 2 cross-fn = 5 standalone meetings
		// 2 extra people, 1 extra company, 2 inbox, 1 archive

		expect(byType.meeting).toBeGreaterThan(0);
		expect(byType.decision).toBeGreaterThan(0);
		expect(byType.metric).toBeGreaterThan(0);
		expect(byType.person).toBe(2); // extras only
		expect(byType.company).toBe(1);
	});

	test("every spec references at least one anchor (cross-ref discipline)", () => {
		const specs = buildExpansionMatrix({
			anchors: SAMPLE_ANCHORS,
			counts: SMALL_COUNTS,
			startDate: "2025-09-01",
			endDate: "2026-04-30",
		});
		for (const spec of specs) {
			expect(spec.anchorRefs.length).toBeGreaterThanOrEqual(1);
		}
	});

	test("every spec has a unique target path (no slug collisions)", () => {
		const specs = buildExpansionMatrix({
			anchors: SAMPLE_ANCHORS,
			counts: SMALL_COUNTS,
			startDate: "2025-09-01",
			endDate: "2026-04-30",
		});
		const paths = specs.map((s) => s.targetPath);
		expect(new Set(paths).size).toBe(paths.length);
	});

	test("dated specs (meetings, decisions) carry a dateContext string", () => {
		const specs = buildExpansionMatrix({
			anchors: SAMPLE_ANCHORS,
			counts: SMALL_COUNTS,
			startDate: "2025-09-01",
			endDate: "2026-04-30",
		});
		const datedTypes = new Set(["meeting", "decision"]);
		for (const spec of specs) {
			if (datedTypes.has(spec.targetType)) {
				expect(spec.dateContext).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			}
		}
	});

	test("dates fall within [startDate, endDate]", () => {
		const start = "2025-09-01";
		const end = "2026-04-30";
		const specs = buildExpansionMatrix({
			anchors: SAMPLE_ANCHORS,
			counts: SMALL_COUNTS,
			startDate: start,
			endDate: end,
		});
		for (const spec of specs) {
			if (spec.dateContext) {
				expect(spec.dateContext >= start).toBe(true);
				expect(spec.dateContext <= end).toBe(true);
			}
		}
	});

	test("metric monthly snapshots use YYYY-MM in path", () => {
		const specs = buildExpansionMatrix({
			anchors: SAMPLE_ANCHORS,
			counts: SMALL_COUNTS,
			startDate: "2025-09-01",
			endDate: "2026-04-30",
		});
		const metricSnaps = specs.filter((s) => s.targetType === "metric" && s.monthSnapshot);
		expect(metricSnaps.length).toBeGreaterThan(0);
		for (const snap of metricSnaps) {
			expect(snap.targetPath).toMatch(/^metrics\/[a-z0-9-]+\/\d{4}-\d{2}\.md$/);
		}
	});

	test("project subfiles nest under projects/<slug>/", () => {
		const specs = buildExpansionMatrix({
			anchors: SAMPLE_ANCHORS,
			counts: SMALL_COUNTS,
			startDate: "2025-09-01",
			endDate: "2026-04-30",
		});
		const projectSubfiles = specs.filter((s) => s.parentProjectSlug);
		expect(projectSubfiles.length).toBeGreaterThan(0);
		for (const sub of projectSubfiles) {
			expect(sub.targetPath.startsWith(`projects/${sub.parentProjectSlug}/`)).toBe(true);
		}
	});

	test("deterministic — same inputs produce identical output", () => {
		const specs1 = buildExpansionMatrix({
			anchors: SAMPLE_ANCHORS,
			counts: SMALL_COUNTS,
			startDate: "2025-09-01",
			endDate: "2026-04-30",
		});
		const specs2 = buildExpansionMatrix({
			anchors: SAMPLE_ANCHORS,
			counts: SMALL_COUNTS,
			startDate: "2025-09-01",
			endDate: "2026-04-30",
		});
		expect(specs1).toEqual(specs2);
	});
});
