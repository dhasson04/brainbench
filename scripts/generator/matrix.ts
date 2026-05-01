// Expansion matrix: given anchor entities + per-category counts, produce a
// deterministic list of ExpansionSpec objects telling the orchestrator what
// to generate. Deterministic so tests can pin expected output and so two
// runs of the generator with the same inputs produce the same brain shape.

import type { EntityType } from "../../lib/entity";
import { dedupeSlug, slugify, targetPath } from "./slug";

export type Anchor = {
	slug: string;
	type: EntityType;
	description: string;
	body: string;
};

export type AnchorIndex = {
	people: Anchor[];
	companies: Anchor[];
	projects: Anchor[];
	decisions: Anchor[];
	concepts: Anchor[];
};

export type ExpansionCounts = {
	meetingsPerPerson: number;
	decisionsPerPerson: number;
	statusSnapshotsPerProject: number;
	adrsPerProject: number;
	meetingsPerProject: number;
	meetingsPerCompany: number;
	refsPerConcept: number;
	metricDefinitions: number;
	monthlySnapshotsPerMetric: number;
	allHandsCount: number;
	boardMeetingCount: number;
	crossFunctionalMeetingCount: number;
	extraPeopleCount: number;
	extraCompanyCount: number;
	inboxCount: number;
	archiveCount: number;
};

export type MatrixOptions = {
	anchors: AnchorIndex;
	counts: ExpansionCounts;
	startDate: string; // ISO YYYY-MM-DD; earliest synthetic date in the brain
	endDate: string; // ISO YYYY-MM-DD; latest synthetic date in the brain
};

export type ExpansionSpec = {
	targetType: EntityType;
	targetSlug: string;
	targetPath: string;
	promptTemplateId: string;
	anchorRefs: string[];
	parentProjectSlug?: string;
	monthSnapshot?: string;
	dateContext?: string;
	notes?: string;
};

const MEETING_KINDS_PERSON = ["1on1", "review", "planning", "retro"] as const;
const DECISION_TOPICS_PERSON = [
	"scope-shift",
	"role-clarification",
	"team-rebalance",
	"hiring-bar",
] as const;
const STATUS_TOPICS = ["weekly-status", "milestone-update", "risk-review"] as const;
const ADR_TOPICS = [
	"architecture-tradeoff",
	"vendor-selection",
	"deprecation-plan",
	"perf-budget",
] as const;
const PROJECT_MEETING_KINDS = [
	"design-review",
	"customer-feedback",
	"sprint-kickoff",
	"retro",
] as const;
const COMPANY_MEETING_KINDS = [
	"discovery-call",
	"expansion-discussion",
	"qbr",
	"renewal-conversation",
	"escalation",
	"board-update",
] as const;
const METRIC_NAMES = [
	"arr",
	"net-retention",
	"reviewer-time-saved",
	"trust-score-monthly",
	"halt-rate",
	"deploy-frequency",
	"incident-count",
	"signups-weekly",
	"conversion-trial-paid",
	"customer-satisfaction",
	"churn-monthly",
	"gross-margin",
	"runway-months",
	"meetings-per-deal",
	"time-to-first-value",
] as const;
const ALL_HANDS_TOPICS = ["company-update", "milestone-celebration", "q-kickoff"] as const;
const BOARD_TOPICS = ["board-update", "fundraise-prep", "strategy-review"] as const;
const CROSSFN_TOPICS = ["roadmap-sync", "incident-postmortem", "customer-deepdive"] as const;
const INBOX_TOPICS = ["candidate-mention", "vendor-tip", "press-mention", "rumor"] as const;
const ARCHIVE_TOPICS = ["sunset-doc", "deprecated-process", "departed-contractor"] as const;
const EXTRA_PERSON_NAMES = [
	"katherine-park",
	"omar-hassan",
	"ying-li",
	"david-clark",
	"sara-jensen",
	"luis-rivera",
	"emma-thompson",
	"hiroshi-tanaka",
	"naomi-bashir",
	"theo-martens",
	"isabel-vargas",
	"ben-okafor",
	"kira-novak",
	"adrian-petrov",
	"zara-malik",
	"michael-grant",
	"sophia-larsen",
	"oliver-kim",
	"rachel-stein",
	"elias-weber",
	"chloe-richards",
	"farid-khaled",
	"vera-andersen",
	"jonas-becker",
	"ruth-cohen",
	"andre-silva",
	"helena-stone",
	"mateo-fischer",
	"eva-laurent",
	"tomas-marek",
];
const EXTRA_COMPANY_NAMES = [
	"meridian-counsel",
	"wexford-group",
	"northbridge-legal",
	"pinetree-partners",
	"ashford-llp",
	"sterling-counsel",
	"oakridge-firm",
	"summit-legal-tech",
	"riverside-counsel",
	"crown-law-group",
	"hanover-firm",
	"westgate-legal",
	"bayshore-counsel",
	"midfield-firm",
	"holloway-partners",
	"ridgemont-legal",
	"ashbury-group",
	"oakhaven-llp",
	"silvercrest-counsel",
	"ironside-legal",
	"clearwater-firm",
	"highland-counsel",
	"emberlight-legal",
	"goldcrest-partners",
	"prismatic-llp",
];

export function buildExpansionMatrix(opts: MatrixOptions): ExpansionSpec[] {
	const { anchors, counts, startDate, endDate } = opts;
	const specs: ExpansionSpec[] = [];
	const usedSlugs = new Set<string>();

	const start = new Date(`${startDate}T00:00:00Z`).getTime();
	const end = new Date(`${endDate}T00:00:00Z`).getTime();
	const span = end - start;

	function distributedDate(index: number, total: number): string {
		const t = start + Math.floor((span * index) / Math.max(total, 1));
		return new Date(t).toISOString().slice(0, 10);
	}

	function pick<T>(arr: readonly T[], i: number): T {
		const item = arr[i % arr.length];
		if (item === undefined) {
			throw new Error("pick called on empty array");
		}
		return item;
	}

	// Person-bound expansions
	for (const person of anchors.people) {
		for (let i = 0; i < counts.meetingsPerPerson; i++) {
			const date = distributedDate(i, counts.meetingsPerPerson);
			const kind = pick(MEETING_KINDS_PERSON, i);
			const otherPerson =
				anchors.people[(anchors.people.indexOf(person) + i + 1) % anchors.people.length];
			const otherSlug = otherPerson?.slug ?? person.slug;
			const baseSlug = `${date}-${kind}-${person.slug}-${otherSlug}`;
			const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
			usedSlugs.add(slug);
			specs.push({
				targetType: "meeting",
				targetSlug: slug,
				targetPath: targetPath({ type: "meeting", slug }),
				promptTemplateId: kind === "1on1" ? "meeting-1on1" : "meeting-customer",
				anchorRefs: [person.slug, otherSlug].filter((s, idx, arr) => arr.indexOf(s) === idx),
				dateContext: date,
				notes: `${kind} meeting involving ${person.slug}`,
			});
		}
		for (let i = 0; i < counts.decisionsPerPerson; i++) {
			const date = distributedDate(i + 1, counts.decisionsPerPerson + 1);
			const topic = pick(DECISION_TOPICS_PERSON, i);
			const baseSlug = `${date}-${topic}-${person.slug}`;
			const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
			usedSlugs.add(slug);
			specs.push({
				targetType: "decision",
				targetSlug: slug,
				targetPath: targetPath({ type: "decision", slug }),
				promptTemplateId: "adr",
				anchorRefs: [person.slug],
				dateContext: date,
				notes: `${topic} decision driven by ${person.slug}`,
			});
		}
	}

	// Project-bound expansions
	for (const project of anchors.projects) {
		for (let i = 0; i < counts.statusSnapshotsPerProject; i++) {
			const date = distributedDate(i, counts.statusSnapshotsPerProject);
			const topic = pick(STATUS_TOPICS, i);
			const baseSlug = `${date}-${topic}`;
			const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
			usedSlugs.add(slug);
			specs.push({
				targetType: "meeting",
				targetSlug: slug,
				targetPath: targetPath({ type: "meeting", slug, projectSlug: project.slug }),
				promptTemplateId: "status-snapshot",
				anchorRefs: [project.slug],
				parentProjectSlug: project.slug,
				dateContext: date,
				notes: `${topic} for ${project.slug}`,
			});
		}
		for (let i = 0; i < counts.adrsPerProject; i++) {
			const date = distributedDate(i + 2, counts.adrsPerProject + 2);
			const topic = pick(ADR_TOPICS, i);
			const baseSlug = `${date}-${topic}`;
			const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
			usedSlugs.add(slug);
			specs.push({
				targetType: "decision",
				targetSlug: slug,
				targetPath: targetPath({ type: "decision", slug, projectSlug: project.slug }),
				promptTemplateId: "adr",
				anchorRefs: [project.slug],
				parentProjectSlug: project.slug,
				dateContext: date,
				notes: `${topic} ADR for ${project.slug}`,
			});
		}
		for (let i = 0; i < counts.meetingsPerProject; i++) {
			const date = distributedDate(i + 3, counts.meetingsPerProject + 3);
			const kind = pick(PROJECT_MEETING_KINDS, i);
			const baseSlug = `${date}-${kind}`;
			const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
			usedSlugs.add(slug);
			specs.push({
				targetType: "meeting",
				targetSlug: slug,
				targetPath: targetPath({ type: "meeting", slug, projectSlug: project.slug }),
				promptTemplateId: "meeting-customer",
				anchorRefs: [project.slug],
				parentProjectSlug: project.slug,
				dateContext: date,
				notes: `${kind} meeting on ${project.slug}`,
			});
		}
	}

	// Company-bound expansions (all customer/sales meetings)
	for (const company of anchors.companies) {
		for (let i = 0; i < counts.meetingsPerCompany; i++) {
			const date = distributedDate(i, counts.meetingsPerCompany);
			const kind = pick(COMPANY_MEETING_KINDS, i);
			const baseSlug = `${date}-${kind}-${company.slug}`;
			const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
			usedSlugs.add(slug);
			specs.push({
				targetType: "meeting",
				targetSlug: slug,
				targetPath: targetPath({ type: "meeting", slug }),
				promptTemplateId: "meeting-customer",
				anchorRefs: [company.slug],
				dateContext: date,
				notes: `${kind} with ${company.slug}`,
			});
		}
	}

	// Concept-bound expansions: a referencing decision per concept
	for (const concept of anchors.concepts) {
		for (let i = 0; i < counts.refsPerConcept; i++) {
			const date = distributedDate(i, counts.refsPerConcept);
			const baseSlug = `${date}-clarify-${concept.slug}`;
			const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
			usedSlugs.add(slug);
			specs.push({
				targetType: "decision",
				targetSlug: slug,
				targetPath: targetPath({ type: "decision", slug }),
				promptTemplateId: "adr",
				anchorRefs: [concept.slug],
				dateContext: date,
				notes: `decision that clarifies ${concept.slug}`,
			});
		}
	}

	// Independent metric definitions + monthly snapshots
	for (let i = 0; i < counts.metricDefinitions; i++) {
		const metricSlug = pick(METRIC_NAMES, i);
		const dedupedMetricSlug = dedupeSlug(metricSlug, usedSlugs);
		usedSlugs.add(dedupedMetricSlug);
		specs.push({
			targetType: "metric",
			targetSlug: dedupedMetricSlug,
			targetPath: targetPath({ type: "metric", slug: dedupedMetricSlug }),
			promptTemplateId: "metric-snapshot",
			anchorRefs: anchors.projects[0] ? [anchors.projects[0].slug] : [],
			notes: "metric definition",
		});
		for (let m = 0; m < counts.monthlySnapshotsPerMetric; m++) {
			const monthDate = distributedDate(m, counts.monthlySnapshotsPerMetric);
			const monthSnap = monthDate.slice(0, 7);
			const snapSlug = `${dedupedMetricSlug}-${monthSnap}`;
			specs.push({
				targetType: "metric",
				targetSlug: snapSlug,
				targetPath: targetPath({
					type: "metric",
					slug: dedupedMetricSlug,
					monthSnapshot: monthSnap,
				}),
				promptTemplateId: "metric-snapshot",
				anchorRefs: [dedupedMetricSlug],
				monthSnapshot: monthSnap,
				dateContext: `${monthSnap}-15`,
				notes: `${monthSnap} snapshot of ${dedupedMetricSlug}`,
			});
		}
	}

	// Standalone meetings (all-hands, board, cross-functional)
	for (let i = 0; i < counts.allHandsCount; i++) {
		const date = distributedDate(i, counts.allHandsCount);
		const topic = pick(ALL_HANDS_TOPICS, i);
		const baseSlug = `${date}-all-hands-${topic}`;
		const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
		usedSlugs.add(slug);
		specs.push({
			targetType: "meeting",
			targetSlug: slug,
			targetPath: targetPath({ type: "meeting", slug }),
			promptTemplateId: "meeting-all-hands",
			anchorRefs: anchors.people.slice(0, 2).map((p) => p.slug),
			dateContext: date,
			notes: `all-hands: ${topic}`,
		});
	}
	for (let i = 0; i < counts.boardMeetingCount; i++) {
		const date = distributedDate(i, counts.boardMeetingCount);
		const topic = pick(BOARD_TOPICS, i);
		const baseSlug = `${date}-board-${topic}`;
		const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
		usedSlugs.add(slug);
		specs.push({
			targetType: "meeting",
			targetSlug: slug,
			targetPath: targetPath({ type: "meeting", slug }),
			promptTemplateId: "meeting-board",
			anchorRefs: [
				...(anchors.people[0] ? [anchors.people[0].slug] : []),
				...(anchors.companies[0] ? [anchors.companies[0].slug] : []),
			],
			dateContext: date,
			notes: `board meeting: ${topic}`,
		});
	}
	for (let i = 0; i < counts.crossFunctionalMeetingCount; i++) {
		const date = distributedDate(i, counts.crossFunctionalMeetingCount);
		const topic = pick(CROSSFN_TOPICS, i);
		const baseSlug = `${date}-crossfn-${topic}`;
		const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
		usedSlugs.add(slug);
		const refPersonA = anchors.people[i % anchors.people.length]?.slug;
		const refPersonB = anchors.people[(i + 1) % anchors.people.length]?.slug;
		specs.push({
			targetType: "meeting",
			targetSlug: slug,
			targetPath: targetPath({ type: "meeting", slug }),
			promptTemplateId: "meeting-customer",
			anchorRefs: [refPersonA, refPersonB].filter((s): s is string => typeof s === "string"),
			dateContext: date,
			notes: `cross-functional: ${topic}`,
		});
	}

	// Extra people (line engineers, advisors not in anchors)
	for (let i = 0; i < counts.extraPeopleCount; i++) {
		const baseSlug = pick(EXTRA_PERSON_NAMES, i);
		const slug = dedupeSlug(baseSlug, usedSlugs);
		usedSlugs.add(slug);
		specs.push({
			targetType: "person",
			targetSlug: slug,
			targetPath: targetPath({ type: "person", slug }),
			promptTemplateId: "concept", // person template handled in prompts.ts; reuse concept template id as a stand-in
			anchorRefs: anchors.people[i % anchors.people.length]
				? [anchors.people[i % anchors.people.length]?.slug as string]
				: [],
			notes: `extra person (line role)`,
		});
	}

	// Extra companies (more customers/prospects)
	for (let i = 0; i < counts.extraCompanyCount; i++) {
		const baseSlug = pick(EXTRA_COMPANY_NAMES, i);
		const slug = dedupeSlug(baseSlug, usedSlugs);
		usedSlugs.add(slug);
		specs.push({
			targetType: "company",
			targetSlug: slug,
			targetPath: targetPath({ type: "company", slug }),
			promptTemplateId: "concept",
			anchorRefs: anchors.companies[i % anchors.companies.length]
				? [anchors.companies[i % anchors.companies.length]?.slug as string]
				: [],
			notes: `extra company (prospect/customer)`,
		});
	}

	// Inbox: unsorted residue
	for (let i = 0; i < counts.inboxCount; i++) {
		const date = distributedDate(i, counts.inboxCount);
		const topic = pick(INBOX_TOPICS, i);
		const baseSlug = `${date}-${topic}`;
		const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
		usedSlugs.add(slug);
		const personRef = anchors.people[i % anchors.people.length]?.slug;
		specs.push({
			targetType: "concept",
			targetSlug: slug,
			targetPath: `inbox/${slug}.md`,
			promptTemplateId: "concept",
			anchorRefs: personRef ? [personRef] : [],
			dateContext: date,
			notes: `inbox triage residue: ${topic}`,
		});
	}

	// Archive: pages no longer current
	for (let i = 0; i < counts.archiveCount; i++) {
		const date = distributedDate(i, counts.archiveCount);
		const topic = pick(ARCHIVE_TOPICS, i);
		const baseSlug = `${date}-${topic}`;
		const slug = dedupeSlug(slugify(baseSlug), usedSlugs);
		usedSlugs.add(slug);
		specs.push({
			targetType: "concept",
			targetSlug: slug,
			targetPath: `archive/${slug}.md`,
			promptTemplateId: "concept",
			anchorRefs: anchors.projects[0] ? [anchors.projects[0].slug] : [],
			dateContext: date,
			notes: `archived: ${topic}`,
		});
	}

	return specs;
}
