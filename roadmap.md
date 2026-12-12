# Edooqoo Roadmap

Lean task list. Details live in `docs/` and `.lovable/plan/`.

## Selected security findings (49, December 2026)

- [x] Public placement invite ownership: a confirmed, non-anonymous user must match both profile ID and email before an invitation can attach a learner to an account. Public delivery remains available and unassigned. Deployed, 67 Deno cases passed; real signed-out invite delivery accepted, persisted teacher/student IDs remained null and no learner was created. Authenticated hosted verification still requires an external teacher session.
- [ ] Restore five mistakenly ignored selected warnings in the Security tab: test email recipients, both worksheet email recipient warnings, calendar teacher notes and public flashcard translation. The agent cannot reverse an ignore. No other findings were managed.
- [ ] Nine protected worksheet-engine findings: require the literal authorization "update the Worksheet Generation Engine" before changing prompts, logging or anonymous/credit gating.
- [ ] Twenty-five Student Hub/calendar/profile findings: require approval of mandatory learner identity verification, including initial password setup and calendar access; blocking existing email-only access changes user-facing behavior.
- [ ] Three public placement delivery/forward findings: require approval of verified recipients while retaining the no-account send workflow.
- [ ] Three Stripe return fulfillment findings: require approval of webhook-only fulfillment and the pending-payment recovery behavior before removing the current return-page fallback.
- [ ] Anonymous worksheet claims and two learner-score findings: require approval of ownership proof for legacy unowned worksheets and server-authoritative score behavior, including self-rated flashcard reviews.

## Flashcards feature page

- [x] Step 1/4: dedicated product-route metadata and BreadcrumbList/SoftwareApplication entities wired through the existing opt-in FeaturePageLayout; typed four-step workflow, B2/C1 business-vocabulary examples and fit-based comparison data prepared for later integration. Eighteen focused tests and SEO audit passed. Existing visual layout, learner practice and scheduling remain unchanged; crawler snapshot refresh remains Step 4. Anki documentation was accessible; Quizlet's official page returned a CAPTCHA, so no pricing, scheduler or feature-absence claims were introduced and its detailed comparison needs rechecking before Step 3.
- [x] Step 2/4: `FlashcardLivePreview` (browser-memory practice, the two real student ratings, intervals from the shared pure `src/lib/flashcards/sm2.ts` now also imported by `useFlashcardLearning`) and the account-focused split first screen with signup return state. Deviation from the plan: two ratings (Again / I Know This), because the real study screen has no Hard or Easy buttons. Existing lower-page copy still names four ratings and is replaced in step 3.
- [x] Step 3/4: `FlashcardAccountWorkflowSteps` and the fit-based `FlashcardComparisonMatrix` (Anki, Quizlet, notebook, official source links) replaced the generic steps and the checkbox table that named four ratings; one `FeatureReferenceLink` to `/spaced-repetition-flashcards-esl.html`, verified as an indexable sitemap page with a self canonical. Redirects and the legacy link map unchanged. Remaining older copy (benefit card wording about one-click extraction) is outside this step.
- [ ] Step 4/4: crawler snapshot refresh, full regression, SEO/content audits and desktop/mobile central-flow verification.

## Account Placement Test feature page

- [x] Step 1/4: dedicated account-workflow metadata (58-character full title, 152-character description) and BreadcrumbList/SoftwareApplication entities, self canonical through opt-in PageSeo in FeaturePageLayout, no FAQPage or invented ratings/pricing. No nonexistent `/features` breadcrumb target. Scoped static-fallback cleanup avoids duplicate route tags and preserves legacy metadata handling. Eleven focused tests, SEO audit and automatic build passed; desktop 1423px/mobile 390px verified single canonical/description/og:url, legacy feature navigation and Back with no page errors. Visual layout and test mechanics unchanged; the crawler snapshot refresh remains Step 4/4 and live publication is not certified.
- [x] Step 2/4: replaced the feature-page screenshot hero with account-focused copy, signup with the exact return path/query, an independent public-test link and the shared tokenless local-only live preview. Kept the existing sections and send form for Step 3. Avoided unsupported time-saving guarantees and model-specific speech claims. Forty-eight focused tests, SEO audit and automatic build passed. Desktop 1423x889/mobile 390x844 verified no horizontal overflow, a real selected answer, full-screen continuation and reload, signup return state and public-send navigation, with zero page errors or placement/AI writes. Recording, completion, account claims and publication were not re-certified; snapshot refresh remains Step 4.
- [x] Step 3/4: added the four-step teacher-reviewed account workflow with a labelled fictional profile example and a fit-based comparison with a level-check call and a PDF/Word test (responsive table, stacked on mobile), both from `featurePlacementTestContent.ts`; replaced the generic steps block, reframed the send form as the no-account option, and kept the public-tool and citation-reference links. Snapshot refresh and full regression remain Step 4.
- [x] Step 4/4: final verification of the account feature page. Refreshed the prerendered `/features/placement-test` snapshot (it still carried the pre-rebuild H1 and title); it now has the account H1, workflow, comparison and send sections, one canonical/description/og:url and the BreadcrumbList/SoftwareApplication/WebPage entities with no em dashes. Full Vitest regression passed (221 files, 3083 tests, run with the sandbox `canvas` native module moved aside because its binding is missing for the current Node ABI, an environment issue unrelated to the code). `seo:audit`, `content:audit`, snapshot snippet/head checks, JSON-LD dedupe check, duplicate-meta and structured-data audits passed; content uniqueness measures 0.046 containment against `/placement-test` (0 near-duplicates). Browser flow at 1423x889 and 390x844: single canonical after hydration, no horizontal overflow, comparison region without inner overflow, preview answer -> Open full screen on the next question -> saved answer after Prev and after reload, public-test link, signup with the return path, zero page errors and zero placement/AI writes. Application code is unchanged in this step. Not rechecked: recordings, the completed-result screen, Deno functions (untouched), authenticated account claims and the published site.

## Homepage live placement preview

- [x] Step 1/4: prepare `PlacementLiveTestEmbed` with the default unchanged card, a borderless embedded variant with fixed responsive frame heights, and an opt-in teacher send action (callback or public send page). Twenty-three focused tests passed; desktop 1251px/mobile 390px verified the existing preview answer -> full-screen saved-answer handoff with zero page errors and unchanged 590px/700px frame heights. Automatic build OK. The new variant is not mounted on the homepage yet, so its final tab layout remains Step 2/4.
- [x] Step 2/4: replaced the homepage Placement Test example report with the real tokenless embedded preview; removed the obsolete skill bars and preserved the existing Quick Send dialog callback. The iframe now fills the fixed-height tab body, avoiding added framing and tab-height changes while the default `/placement-test` card remains unchanged. Updated the existing action test to match the new live-preview flow; 26 focused tests and automatic build passed. Desktop 1251px/mobile 390px verified lazy tab mounting, selected-answer/position continuation and reload in the full test, state restore after tab remount, the four-field send dialog, zero panel-height shift, zero horizontal overflow, zero page errors and zero placement/AI writes. Expanded integration coverage and final regression remain Steps 3/4 and 4/4.
- [x] Step 3/4: added 22 runtime regression cases covering callback isolation during tab changes, the existing send fallback, card/embedded full-screen actions (normal/keyboard/Control/Command/middle clicks), right-click passthrough, missing or inaccessible frame listeners, failed-save blocking and successful retry without disabling sending. The embedded link is also exercised with the actual public-session hook and synthetic frame/storage boundaries to verify synchronous last-answer persistence, exact position restoration, storage denial and pending-answer recovery without learner RPCs. All 48 focused tests passed. Repeated desktop 1251px/mobile 390px browser flow passed: preview answer -> full test -> reload -> tab remount -> four-field send dialog, zero panel shift/overflow/page errors/placement writes. Application code is unchanged in this step; full regression, completion/recording checks and publication are not certified here and remain Step 4/4 or separate hosted checks.
- [x] Step 4/4: final verification of the mounted homepage preview. Full Vitest regression passed (218 files, 3072 tests; six jsdom-environment files were rerun separately because the sandbox `canvas` native binding is missing for the current Node ABI, an environment issue unrelated to the code); `seo:audit` and `content:audit` passed; automatic build OK. Browser flow at 1423x889 and 390x844: lazy mount after tab click, unchanged tab-panel height (660px/800px), no horizontal overflow, answer in the preview -> Open full screen on the next question -> saved answer after Previous and after reload -> four-field send dialog, zero page errors and zero placement/AI writes. Application code is unchanged in this step. Not rechecked: recordings, the completed-result screen inside the frame, Deno functions (untouched) and the published site.

## Placement preview technical sync

- [x] Both full-test links (`Open full screen`, `Try full test as student`) flush the framed preview before opening; the preview and the full test follow each other through the shared local session without stale write-backs; the preview header states that answers stay in this browser. 14 handoff tests and desktop/mobile browser flow (preview -> full test -> back to preview) passed with zero learner writes; `/placement-test` snapshot refreshed. Recordings, the completed-result screen inside the frame and publication were not rechecked.

## SEO/GEO podlanding hubs

- [x] Step 1: safe canonical consolidation and feature-to-reference links.
- [x] Step 2: anonymous Quick Send on the placement-test feature page.
- [x] Step 3: cached interactive generator preview with 28 active exercise types, six CEFR workplace contexts and zero AI/token calls; 168 combinations, desktop/mobile browser flow and all SEO/content audits passed.
- [x] Step 4: shared teacher-reviewed Bridge on all 68 indexable root pSEO pages, with preserved source-tagged signup CTAs and a `/one-minute-prep` learning-loop link; retired homework redirect removed from enrichment. Two consecutive syncs were byte-identical; 140 focused tests, SEO/GEO/content/routing audits, zero near-duplicates and desktop/mobile browser navigation passed.
- [ ] SPA snapshot refresh: local prerender timed out on every route; rerun in the normal CI/publication pipeline. The static generator hub and Bridge pages are generated and verified independently.

## Generation modal conversion

- [x] Remove the redundant left workflow block and deliver three concise visual slides per audience, safe new-tab signup/learner-plan links and eight-second hover/focus-paused rotation. Twelve regression cases and full suite (1757 tests) passed; real anonymous generation produced a saved worksheet, signup opened in a new tab, all six slides rendered, mobile/dark/laptop with 25 exercises passed, no browser errors and protected engine/llms hashes unchanged. Signed-in presentation verified with fixtures only; authenticated end-to-end remains unavailable on external unmanaged Supabase. Spec: docs/ux/generation-modal-conversion-spec.md.

## Landing worksheet-generator hero

- [x] Replaced the abstract first screen with an explicit AI Worksheet Generator H1, adult 1:1 positioning, an immediately visible worksheet/test/prep-loop preview and a low-friction topic handoff into the existing anonymous form. Preserved generation, pricing, canonical and claim-flow contracts; retired `/demo` was not revived. Desktop/mobile Playwright, zero-request prefill, SEO audit, typecheck and targeted tests passed. Spec: `docs/ux/landing-worksheet-generator-hero-spec.md`.
- [x] Implemented the approved teaching-toolkit first screen, four previews, explicit-play sandboxed Teacher Film v3, local placement-test sample and full tour on `/one-minute-prep`. 33 targeted tests, SEO audit, automatic build and desktop/mobile central browser paths passed; panel shift=0 at 360/390/768/1212/1920px, fullscreen and static reduced-motion passed, zero generation/test writes, 107 protected hashes unchanged. Corrected unsupported film-duration/question-count claims; sublanding architecture, production teaching verification and publication remain outside scope. Spec: `docs/ux/landing-worksheet-generator-hero-spec.md`.
- [x] Hero refinement step 1/4: restored rounded pill controls and preview framing, and applied the approved H1, single supporting paragraph and CTA copy. Six targeted tests, typecheck, desktop/mobile browser checks, exact topic handoff and zero generation requests passed.
- [x] Hero refinement step 2/4: five realistic preview tabs, separate Homework and Flashcards, local card reveal and dedicated card CTAs. Nine targeted tests, typecheck, SEO audit and automatic build passed; browser verified every CTA, signed-out placement routing, exact topic handoff with zero generation, no page errors, and zero panel-shift/overflow at 360/390/768/1380/1920px.
- [x] Hero refinement step 3/4: fixed the negative canvas radius that stopped playback at 83.2 seconds; simplified nano-point fills, culled offscreen glows and cached hit-list reads within each frame. Thirteen targeted tests passed, including a reproduced-before/fixed-after crash case; browser verified continuous learning-model playback, pause/restart/seek/keyboard, fullscreen, offscreen suspension/resume, full-tour route, desktop/mobile and static reduced-motion with zero page errors or writes. At the nano zoom, the local benchmark fell from 83 to 6 gradients/frame and p95 frame interval from 33.3 to 16.7 ms (not a universal device guarantee); automatic build OK, 107 protected hashes unchanged.
- [x] Hero refinement step 4/4: refined the Placement Test dialog into a three-step teacher workflow with skill coverage, a primary `Send Placement to Student` action to `/dashboard?action=add-student`, a secondary four-question local student sample and a completion state with the same send action. Nine targeted tests and typecheck passed; desktop/mobile browser verification completed the full sample, reset it on close, reached the signed-out login redirect and observed zero generation/test-creation requests, horizontal overflow or page errors; automatic build OK.
- [x] Placement refinement step 1/3: market differentiation and full student/teacher workflow copy in the dialog; verified in the central browser path.
- [x] Placement refinement step 2/3: full interactive public placement test in a new tab, local 48-hour answers/recordings, deterministic preview result and expiring summary-only share link; no learner records, AI grading or remote writes. Sixty targeted tests, typecheck and automatic build passed. Browser completed all eight sections, three IndexedDB recordings, exact-question reload, result/copy/shared-link readback and 390px layout with zero relevant requests or page errors; fixed the loading anchor that restored q1 instead of the saved position.
- [x] Placement refinement step 3/3: unauthenticated Quick Send with student/teacher fields, server-routed invitation and copy/email sharing.
- [x] Placement repairs step 5/5 local/public verification: 319 focused Vitest and 22 Deno tests passed; full suite 208 files / 2918 tests passed with temporarily quarantined broken optional canvas restored afterwards. Actual Quick Send, full invited completion, automatic provider-accepted teacher/student results, clipboard readback, sequential listening, student-token isolation and forwarding passed; synthetic teacher-report signup/login and desktop/mobile presentation passed separately. Required claim writes fail safely with compensating cleanup and failed pending claims are retained. Automatic build and SEO audit OK, 107 protected hashes unchanged. Evidence and limitations: `docs/operational/placement-step-5-verification.md`.
- [ ] Placement hosted verification: authenticated claim and Prep/Insights/goals/pacing readback remain blocked by the unavailable external Supabase teacher session; inbox delivery/rendering cannot be inspected. Synthetic auth and provider acceptance do not certify these checks.

## Placement claim first-screen repair

- [x] Step A: open the exact claimed test, refresh the students cache immediately, and suppress Add Student only while a placement claim is pending, including email/OAuth returns. Verified with 101 Vitest cases, 20 Deno cases and the real already-claimed teacher report: both entries opened the same test, the student appeared without reload, no modal or page errors.
- [x] Step B: registered Quick Send invites bind server-owned teacher/student links, new learners stay hidden until completion, and invited submission auto-claims the exact reviewed test with idempotent retry, safe rollback and a direct account email link. Existing active learners are reused; manual claims enforce invite ownership. Verified by 102 Vitest cases, 27 Deno cases, automatic build and a controlled live invite -> auto-claim -> duplicate-rejection flow (one reviewed test, profile, two goals, pending marker cleared); all verification records were removed. Real inbox rendering and a repeated authenticated browser pass were not rechecked.
- [x] Step C: public placement submission persists sanitized Bank 2 Form A answers (never returned by `action: "get"`), claim/auto-claim seeds all 72 `student_test_questions` from the parity-tested `WELCOME_TEST_SEED_BANK_2A` and delegates full grading, AI analysis, `test_skill_results`, DSLM events/metrics, goals and pacing to `process-welcome-test` (`skip_emails: true`), legacy reports without answers get enriched profiles plus `test_skill_results`, and `TestDetailsView` auto-refreshes once background analysis promotes the test to `reviewed`. Verified by 327 Vitest cases, 37 Deno cases, automatic build and a controlled live invite -> submit -> auto-claim -> `process-welcome-test` run (72 questions, 35 graded, 6 skill results, real AI summary, learning path, trait evidence, 34 skill metrics, 2 goals, pacing proposal, `reviewed` status, `get` without `answers`); all verification records were removed. Real inbox rendering and an authenticated browser pass were not rechecked.

## Public placement report teacher preview

- [x] Full report step 5/5 local/public closeout: 3023 Vitest tests in 214 files (including 12 actual isolated PostgreSQL reservation/transaction cases), 61 Deno tests and five new adversarial HTTP cases passed. Full-suite pass used a temporarily quarantined broken optional canvas package, restored immediately afterwards. Production grants verified for all five claim/planning RPCs; live QA generated three B1 proposals and four contiguous phases, cached actions matched persisted readback, spoofed student roles and privileged actions were denied, manual form topic/exercises were applied with no learner binding or generation request, desktop/mobile 390px passed without page errors. Evidence and security limitations: `docs/operational/placement-full-report-step-5-verification.md`.
- [ ] Full report hosted teacher claim: authenticated claim and owned profile/lesson/path readback cannot be certified without an external Supabase teacher session; Lovable session minting is unavailable. Existing separate inbox verification limitation remains.
- [ ] Full report security follow-up: four deep-scan findings on anonymous invitation/forwarding remain open; changing email-verification and invite ownership contracts requires a separate approved scope. Known-leaked password protection requires the owner to enable it in the external Supabase dashboard. Other project-wide scan findings are outside this placement closeout.
- [x] Full report step 4/5: teacher-token-only cached macro learning path (3-5 contiguous phases) via isolated `placement-learning-path` Lovable Responses role, atomic persistence in `dslm_curriculum_phases` for ownership transfer, fixed diagnostic phase query columns, and account CTA in `PlacementLearningPathSection`. Live AI produced 4 contiguous B1 workplace phases and cached readback; desktop/mobile 390px zero overflow/errors, student token isolation passed, 56 Deno, 79 focused Vitest (incl. 6 isolated SQL learning-path cases) passed. Functions and migration deployed; protected engine unchanged. Authenticated hosted claim remains unverified because external Supabase sessions cannot be minted.
- [x] Full report step 3/5: teacher-token-only cached three first-lesson proposals, atomic suggestion persistence and manual CEFR/exercise/topic handoff, selected lesson retained through account claim. Live AI produced exactly three A2 proposals and one cached request; desktop/mobile form readback, zero automatic generation, zero overflow/errors, 71 focused Vitest, 6 isolated SQL and 48 Deno cases passed. Functions and migrations deployed; protected engine unchanged. Authenticated hosted claim remains unverified because external Supabase sessions cannot be minted.

- [x] Step 1/4: added fixed illustrative AI analysis, six grouped trait sections and three real-bank sample questions to the preview data builder, with no UI changes; 19 focused tests passed.
- [x] Step 2/4: rebuilt the sample teacher-account preview with the account-style test summary, AI analysis, level suggestion, assessment, six skill rows, grouped traits and feedback controls, three sample questions with teacher notes, goals and first-lesson CTA; repeated sample labels and disabled account-only controls.
- [x] Step 3/4: harmonized report hierarchy and responsive layout; the authentic summary stays at `max-w-3xl`, the unclaimed teacher-account sample uses the account's `max-w-4xl`, mobile cards and long skill rows wrap cleanly, and legacy self-assessed levels match across both views. The real report passed 390px/1280px browser checks with no horizontal overflow or page errors; 20 focused tests passed.
- [x] Step 4/4: 20 focused tests, typecheck, targeted ESLint and automatic build passed; all 10 preview blocks, 21 trait-feedback groups, three questions and 87 button states passed at 390/1280px in light/dark with zero overflow or page errors. The signup CTA preserved the pending claim and opened `/signup`; mocked student views in all four variants kept the authentic summary, forwarding card and no teacher preview.

## UX North Star

Reference: `docs/ux/target-teacher-experience.md` (approved 2026-09-02).

- [x] Dashboard → Today (v6.9.109) — spec: `docs/ux/dashboard-today-spec.md`
  - [x] Phase 0 — docs + roadmap
  - [x] Phase 1 — data hooks (`useNextUpStudents`, `useDashboardAttention`, `useDashboardCounts`) + `formatGoal` lib
  - [x] Phase 2+3 — dashboard components + `Dashboard.tsx` rewrite
  - [x] Phase 4 — `/students` (`AllStudentsPage` + `useStudentsOverview`)
  - [x] Phase 5 — `/profile` Usage card + `AddStudentDialog` Hub helper text
  - [x] Phase 6+7 — `OnboardingChecklistGate`, `unifiedBell:open`, demo data signals
  - [x] Phase 8 — cleanup (`NextPrepStrip` removed) + RAG (`docs/llm-context.md`, `public/llms.txt`)

- [x] Quick student access (v6.9.110) — header search, recent pills, inline All students, nav switcher on /dashboard
  - [x] Step 1 — `src/lib/students/quickAccess.ts` + unit tests
  - [x] Step 2 — `StudentQuickSearch` + `RecentStudentsBar` in `Dashboard.tsx`
  - [x] Step 3 — expandable All students tile; split Worksheets tile opens recent items from its chevron
  - [x] Step 4 — `StickyNav` on /dashboard + filter in `NavStudentSwitcher`
  - [x] Step 5 — memory (`mem/features/dashboard/quick-student-access.md`) + RAG (`docs/llm-context.md` v6.9.110)

- [x] Student Workspace (v6.9.111) — 4 tabs (Prep / Timeline / Library / Learning model) + snapshot panel — spec: `docs/ux/student-workspace-spec.md`
  - [x] M0 — spec document + roadmap entry (code-verified current state, permanent `?tab=` alias map, data-source field audit)
  - [x] M1 — `src/lib/students/workspaceTabs.ts` + `resolveTab()` alias tests (no UI)
  - [x] M2 — `EntityRow` + `MeetingLinkField` extracted from `StudentPage.tsx` (no visual change; `StudentPage.tsx` 1256 → 1081 lines)
  - [x] M3 — `StudentHeaderBar` + `StudentSnapshotPanel` + `StudentSettingsMenu`
    - [x] M3.1 — `studentSnapshot.ts` selectors + `useStudentNextLesson` (no UI)
    - [x] M3.2 — `StudentHeaderBar` + `StudentSnapshotPanel` + `StudentSettingsMenu` components (built, not yet mounted)
    - [x] M3.3 — mounted in `StudentPage.tsx`; duplicated Back/Edit/Delete/meeting-link controls removed
  - [x] M4 — `PrepTab` (`NextLessonCard`, `LastLessonStrip`, `QuickNoteBox`)
    - [x] M4.1 — `src/lib/students/prepPlan.ts` + 21 unit tests (no UI)
    - [x] M4.2 — `NextLessonCard`, `LastLessonStrip`, `QuickNoteBox` (built, mounted in M4.4)
    - [x] M4.3 — `PrepTab.tsx` composition
    - [x] M4.4 — mounted as first tab in `StudentPage.tsx` (`?tab=prep`); default stays `dslm` until M7
  - [x] M5 — `useStudentTimeline` (zero queries) + `TimelineTab`
    - [x] M5.1 — `src/lib/students/timelineEvents.ts` + 26 unit tests (no UI)
    - [x] M5.2 — `useStudentTimelineSources` (3 lazy queries + demo) + pure `useStudentTimeline`
    - [x] M5.3 — `TimelineFilters` + `TimelineEventRow`
    - [x] M5.4 — `TimelineTab` composition + mount as second tab in `StudentPage.tsx`
    - [x] M5.5 — spec section 7 update + roadmap (RAG stays in M8)
  - [x] M6 — `LibraryTab` with segments and collapsed Deleted
    - [x] M6.1 — `src/lib/students/libraryItems.ts` + 15 unit tests (no UI)
    - [x] M6.2 — Library presentation components
    - [x] M6.3 — `LibraryTab` composition
    - [x] M6.4 — mount Library beside legacy tabs (StudentPage `?tab=library`, 10 tabs)
    - [x] M6.5 — spec sections 5/6 (real `LibraryTabProps`) + new section 8 "Library data sources" + roadmap (RAG stays in M8)
  - [x] M7 — switch to 4 tabs, `resolveTab` routing, `studentPrepPath()` → `?tab=prep`, `React.lazy`
    - [x] M7.1 — harden the routing contract (`buildWorkspaceParams`, preserved deep-link params, canonical Prep quick access; no UI)
    - [x] M7.2 — URL is the source of truth in `StudentPage.tsx` (`resolveWorkspaceParams`, canonicalisation with `replace`, Timeline filter + Library section read from the URL); legacy `?tab=` panels still render verbatim
    - [x] M7.3 — replace the 10-tab strip with Prep / Timeline / Library / Learning model; canonicalise legacy panels and route internal workspace actions through the URL contract
    - [x] M7.4 — code-split Timeline / Library / Learning model with `React.lazy` named-export adapters behind local `SectionSkeleton` Suspense boundaries; Prep stays eager, no route-level changes in `App.tsx`
    - [x] M7.5 — legacy tools kept fully usable as contextual panels: Timeline `filter=lessons|homework|tests` mount `StudentCalendarTab` / `StudentHomeworkTab` / `StudentTestsTab` (URL-owned `testId`), Library `flashcards` / `homework` segments mount `FlashcardSetsSection` (URL-owned `set`) / `StudentHomeworkTab`
    - [x] M7.6 — internal writes are canonical: `DSLMTab.handleScrollTo()` writes `tab=model&view=…` via `buildWorkspaceParams`; `focus`/`_`/`editSuggestion` consumed through functional `setSearchParams` updaters; external legacy producers intentionally untouched (permanent alias map)
    - [x] M7.7 — full browser regression matrix (verified on real test account incl. set= and testId= deep links)
    - [x] M7.8 — phase documentation: spec section 4 rules (`buildWorkspaceParams`, `editSuggestion`, push vs replace) + new section 15 "M7 as built — lazy boundaries and compatibility tools"; no RAG (stays in M8)
    - [x] M7.9 — impact analysis: legacy producer inventory (spec section 16) + 9 regression-guard tests
    - [x] M7.10 — final verification on a real account: 15/16 URL matrix PASS (set= needs a student with sets), lazy PASS, Back/Forward PASS; mobile overflow from global StickyNav + one render warning logged (spec 15.5)
  - [x] M7.11 — scope lock audit (spec section 17)
  - [x] M7.12 — change report (spec section 18)
  - [x] M8 — docs/memory closure
    - [x] M8.1 — unused code review on StudentPage (no visual change)
    - [x] M8.2 — RAG entry v6.9.111 Student Workspace in `docs/llm-context.md` + stale `studentPrepPath` line fixed
    - [x] M8.3 — `public/llms.txt` decision (no change — internal UI detail, see spec section 18)
    - [x] M8.4 — project memory (workspace-4-tabs added, quick-add-note updated, index updated)
    - [x] M8.5 — AGENTS.md rule
    - [x] M8.6 — roadmap + spec section 18 (18.1 M8 closure result)
    - [x] M8.7 — final verification (spec 18.1)
- [x] Learning plan tab (2026-10) — stage-driven Plan / Insights replaces the Model Cockpit — spec: `docs/ux/learning-model-spec.md`
  - [x] L0 spec + memory
  - [x] L1 pure rules (`orderUpNext`, `computeModelReadiness`, `buildInsightsSummary`, `describeFit`, `resolveModelSegment`) + unit tests
  - [x] L2 Prep and Learning plan share one next-lesson order; suggestion mutations broadcast across instances
  - [x] L3–L5 Plan (setup checklist, Needs your OK, Up next, roadmap stepper, goals) and Insights; legacy editors in side sheets
  - [x] L6 Prep "From the plan" link, "Learning plan" labels
  - [x] L7 dead code removed (PathwayView, NextStepsSection, NextStepBanner, cockpit, badges, SkillsView, DSLM explainer, modelHealth, dslm:openSubsection), docs
  - [ ] L8 real-account browser pass + 5-teacher Martha test
- [ ] Guided mode beyond the dashboard

## SEO/GEO generator cleanup, Step 1

- [x] Remove visible bot sections and citation FAQs from public-page generators; retain JSON-LD and factual citation paragraphs.
- [x] Align structural audits and strengthen visible bot-text detection.
- [x] Regenerate committed snapshots through seo:sync-generated; focused content-verification suite passed (21 tests).
- [x] Follow-up verification completed in Step 4, Phase 4.4: 1156 unit tests, SEO/content/structured-data/sitemap audits and independent generated-contract reviews passed. Production SEO outcomes require publication and later GSC evidence; no ranking penalty diagnosis is established by this cleanup.
- [ ] Full SEO production build: deferred to the agreed follow-up and automatic build process.

## Deferred

- [ ] Test runner mismatch: `autoGenerateBootstrap.test.ts` uses vitest-only APIs, fails under `bun test`

- [ ] P2.2 Multi-voice TTS (explicitly excluded until further notice)
- [ ] SEO growth: `/blog/communicative-language-teaching-activities.html` content + meta rewrite

- [x] M9 — 360px overflow fixes: /calendar header wrap, /worksheets table scroll container, /settings/mcp endpoint break-all, PacingProposalsBell icon-only <640px
- [x] AI eval for closed items in Create Homework (live session) and worksheet Mark done
- [x] Closed AI eval hardening: shared key verdict (`key_verdict`), no answer reveal, `ClosedAiExplanations` display

## AI Defensibility, Pillar 1

- [x] Closure: three-tier taxonomy documentation and project memory, service-only database hardening (145 -> 138 findings), production catalog readback (spec: docs/operational/pillar-1-closure.md)
- [ ] Production state-vector workload benchmark and authenticated HTTP latency: blocked by absence of an authorized operational/session connection for external Supabase; earlier 4.1/15.8 ms samples do not certify <15 ms or p95
- [ ] Remaining 138 database findings: individual RPC contract review and hosted Auth settings/database maintenance access required; no blanket execution revoke or reserved-schema changes
- [x] Stage 1.1: additive micro-skill taxonomy
- [x] Stage 1.2: canonical ratings at the event boundary, flashcard vocabulary evidence, knowledge classification updates, regression tests (869 passed; isolated SQL flow passed; authenticated browser verification unavailable for external Supabase)
- [x] Stage 1.3: owner/service-only read-time state vector RPC, canonical metrics, parity-tested decay, 1056 tests passed; production student reads and <15 ms latency unverified because external Supabase testing has no authorized session (spec: docs/operational/pillar-1-stage-13.md)
- [x] Stage 1.4: zero-regression baseline — SQL contract tests for Stages 1.1-1.3 in `dslmSqlBaseline.test.ts` + cross-cutting TS/parity guards in `pillar1Baseline.test.ts` (spec: `docs/operational/pillar-1-stage-14.md`); production state-vector reads and latency still unverified (external Supabase)

## AI Defensibility, Pillar 2

- [x] Stage 2.1: pure `explainRecommendation` engine with six evidence kinds and 81 unit tests; full suite 1471 tests passed. No UI integration, network calls, database changes or worksheet engine edits; goal/note/diagnostic evidence requires explicit links, diagnostic scored counts are caller-computed from evaluated answers. Two pre-existing shared-function type errors corrected without behavior changes; protected file hashes unchanged.
- [x] Stage 2.2: shared Why This Lesson disclosure in Prep, Learning plan and the applied worksheet preset; exact source and learner/teacher guards, evidence badges, loading/error/Retry/empty states. 1485 tests passed, browser fixtures verified all three surfaces, non-first selection, source text edits, learner switch, small-screen/dark/error/retry states with zero writes and page errors; protected engine and llms.txt hashes unchanged. Authenticated production end-to-end checks remain unavailable on external unmanaged Supabase; fixtures are not production-session verification. Spec: docs/ux/explainable-dslm-spec.md.
- [x] Stage 2.3: competency radar in Insights — pure `competencyRadar.ts` zone classifier (critical_gap <50, retention_alert raw>=80 faded below 80, mastered >=80, in_progress), two-layer radar (stored vs estimated retention) and manual "Add to next lesson" prefill behind the demo guard; 15 unit tests.
- [x] Stage 2.4 closeout: 19 selected source-boundary cases plus 12 executable hook/demo/manual-handoff cases; removed styling-only tests, tightened the exact evidence union and verified actual bootstrap readers do not recognize the manual prefill as generation intent. Full suite: 1745 tests across 120 files passed; protected engine and root/public llms.txt (15 hashed files) unchanged, automatic build OK. Local radar fixture to anonymous form readback passed without page errors; no authenticated production certification. Independent review completed; spec: docs/ux/explainable-dslm-spec.md.
- [ ] Pillar 2 production verification: authenticated end-to-end pass on a real account remains unavailable on external unmanaged Supabase.

## AI Defensibility, Pillar 3

- [x] Stage 3.4 implementation/local closure: goal-scoping and actual feedback-to-conversion integration, HTTP handler tests, seeded SQL preservation/rollback/proof tests and CI PostgreSQL+Deno gates. Final full suite: 195 files / 2842 tests, including 27 isolated PostgreSQL cases; explicit-config Deno: 21 tests. Options-only malformed questions and the preview/save 500-card mismatch corrected. Fresh synthetic central browser flow and real signed-out redirects passed with zero page errors; final endpoint redeployed, live negative gates and CORS passed, automatic build OK, 107 protected hashes unchanged. Independent review found no actionable new regression. Hosted CI/production build and authenticated sessions remain unverified; closeout: `docs/ux/pillar3-student-teacher-workflow-plan.md`.
- [x] Stage 3.3: source-bound self-contained confirmed homework mistakes to shared learner flashcards, teacher review and verified student/Hub actions; service-only snapshot parity and atomic per-attempt/question deduplication. No grading, events, mastery or progress writes on creation. Spec: `docs/ux/pillar3-mistake-flashcards-spec.md`.
- [x] Stage 3.4 for 3.3: 2772 tests across 190 available suites and 3 Deno tests passed, including 13 actual isolated PostgreSQL transaction/RLS/concurrency cases. Real signed-out teacher review redirected to login. Synthetic browser Hub feedback -> create -> study -> reveal -> practice readback, repeated conversion, empty/error/retry, desktop/390px modal passed with 0 page errors. Independent reviews completed; architecture/spec synchronized; automatic build OK.
- [ ] Stage 3.3 hosted end-to-end: blocked by external unmanaged Supabase with no authorized teacher/student test session; local browser fixtures and isolated minimal PostgreSQL do not certify existing production triggers, permissions or the real submit/review/convert/practice evidence loop.
- [x] Stage 3.1: read-only confirmed teacher goals in Student Hub; approved plan: `docs/ux/pillar3-student-teacher-workflow-plan.md`.
- [x] Stage 3.2: shared canonical lifecycle tabs/rows and lazy in-hub published teacher feedback; additive teacher-closure field deployed in `get-student-hub-data`, identity/race protection and URL-owned review selection. No new permissions or worksheet-engine changes. Spec: `docs/ux/pillar3-homework-feedback-spec.md`.
- [x] Stage 3.4 for 3.2: 53 new lifecycle/runtime/boundary cases, 131 focused tests passed; 2703 tests in 186 available suites passed. Browser signed-out redirect and synthetic portal tabs, reviews, error/retry/empty, wrong-id denial, query preservation, dashboard/list deep links, reload/close and 390px layouts passed without page errors. Automatic build OK; protected engine and llms hashes unchanged.
- [ ] Stage 3.2 hosted end-to-end: blocked by no authorized real student/teacher session for external unmanaged Supabase; synthetic fixtures do not certify password/RPC/submit-review-readback behavior.
- [x] Stage 3.4 full-suite completion: the broken optional canvas package was temporarily quarantined so jsdom used its intended fallback, then restored after validation; all five previously blocked suites ran within the unfiltered 195-file / 2842-test pass. This is an environment-qualified result, not an unmodified-environment pass; no source dependencies, test files or test exclusions were changed.
- [ ] Pillar 3 hosted release verification: authorized dedicated teacher/student sessions are unavailable for external unmanaged Supabase. Verify real goal visibility, submit/review/feedback/convert/persisted practice/later evidence, Hub-password enforcement and existing hosted trigger effects before production certification; keep mistake practice BETA.

## SEO/GEO Consolidation, Step 2

- [x] Merged 63 near-duplicate pages (containment 0.65-0.93) into 5 canonical targets: /edooqoo-vs-chatgpt.html, /chatgpt-alternative-for-english-tutors.html, /ai-tools-for-private-english-tutors.html, /edooqoo-vs-twee.html, /edooqoo-vs-busyteacher.html; retired URLs 301 via CONTENT_OVERRIDES + meta-refresh stubs, dropped from sitemap, internal links pruned (Resources, GlobalFooter, citation mesh)
- [x] Removed retired page specs from generators (generate-citable-pages, x1000-content-plan llmStaticSpecs + profession 'worksheet' variant, x1000-editorial-plan comparisonRows + professionTypes) and synced generate-ai-resources + audit-seo-assets expectations
- [x] Verification: 1090 tests PASS, build OK, seo:audit OK, content:audit OK (Martha 128 routes, 0 warnings, 0 orphans), sitemap clean of retired URLs, 146 edge redirects
- [ ] Blog near-duplicates (many posts at 0.85-0.94 containment): separate editorial decision, not part of this step

## SEO/GEO Sitemap Pruning, Step 3

- [x] Retired 28 thin per-profession static pages (rendered `<p>undefined</p>` bug): 10 with an interactive scenario 301 to `/what-to-teach-next/:slug`, 18 merge into `/adult-business-english-lesson-prep.html`; removed from `x1000-content-plan.mjs` and `x1000-editorial-plan.mjs` so regeneration never restores them
- [x] Marked 127 templated blog articles (boilerplate containment >= 0.80) `noindex,follow` via `templatedCloneNoindexSlugs` in `x1000-editorial-plan.mjs` + `CONTENT_OVERRIDES`; 27 legacy static files got a direct robots meta edit; strategic keep pages, redirect targets, and the intentional school-like rejection page excluded
- [x] Replaced numeric page-count assertions in `audit-x1000-plan-completion.mjs` with a quality gate (no retired per-profession patterns in plans)
- [x] Fixed related-link meshes to never link non-indexable routes (`NON_INDEXABLE_ROUTES` filter in `generate-citable-pages.mjs`, incl. a latent negative-modulo crash in `meshLinks`); rewrote 8 stale hub links in `clusterHubs.ts` and `Resources.tsx`; noindexPriorityLinks 11 -> 0
- [x] Verification: 1090 tests PASS, build OK, seo:audit OK (939 checks), Martha PASS (0 warnings), sitemap 407 -> 252 URLs, 174 edge redirects, content-uniqueness regenerated
- [x] Pre-existing internal-link debt (identical before Step 3): 1 orphan strategic route (`/blog/esl-games-for-teachers`), 5 weak top-40, 33 weak top-120 routes; resolved in Step 4, Phase 4.1.
- [ ] Production: publish + prerendered snapshots deploy, then "Validate fix" in GSC

## SEO/GEO Hub Strengthening, Step 4

- [x] Phase 4.1: connected `/blog/esl-games-for-teachers` from Toolkit, Resources and Exercise Design Hub; strengthened five weak top-40 routes and all 33 weak top-120 routes through registry-filtered topic rotation (at most three additional links per donor, existing recommendations preserved). Synced generated output and refreshed five SPA snapshot bodies; second sync left public/AI outputs byte-identical. Verification: 1098 tests passed, content:audit and SEO/metadata/structured-data audits passed; graph orphan=0, weakTop40=0, weakTop120=0, noindexPriority=0; sitemap remains 252 URLs. Three live navigation paths verified without page errors. Production publication and GSC outcomes are not verified.
- [x] Phase 4.2: all 17 unlisted blog pages with containment >= 0.85 are strategic (`STRATEGIC_BLOG_SLUGS`, required citation articles) or 301 targets, so none were noindexed; fixed 9 listed clones from `x1000-content-plan.mjs` that rendered indexable HTML despite registry noindex (now `noindex,follow`, removed from AI resources), guarded by `templated-clone-noindex.test.mjs`.
- [x] Strategic pages with containment 0.85-0.94 rewritten in Public Content Remediation Step 1.
- [x] Phase 4.3: exposed `/tools` and the Next Lesson Decision Tool across all four hubs and `/esl-worksheets`; `/tools` links back to the hubs; reviewed links to real published Gallery worksheets are revalidated for publication before display. Gallery worksheet pages pass only an exact CEFR level to the decision tool; level/source-only links never create a result. Verification: 1106 tests, sync twice with no second-run changes, SEO/content/meta/JSON-LD/structured-data audits, graph thresholds and seven snapshots passed; real gallery-to-decision, error/retry/empty, shared-result and 360px flows passed without page errors. Spec: `docs/ux/public-tools-gallery-spec.md`.
- [ ] Direct Gallery exercise excerpts: awaiting author reuse permission and a publication-filtered, bounded public content read; current detail read does not enforce `is_public=true` in SQL.
- [x] Phase 4.4: completed full `seo:sync-generated` synchronization twice; byte-level comparison of 697 public/generated resources found zero second-run changes. CI now invokes the same ordered command twice with clean-diff checks, then full `content:audit`, check-only backlink/snapshot guards and edge-routing tests; `seo-ci-contract.test.mjs` protects this contract. Updated root `AGENTS.md` and existing SEO/Gallery architecture paragraphs in `docs/llm-context.md`, without release-note additions or manual edits to `llms.txt`. Verification: 1156 tests passed across 88 files, all content assertions passed, sitemap=252, graph orphan=0/weakTop40=0/weakTop120=0/noindexPriority=0, metadata/JSON-LD/structured-data checks passed, and live public tools-to-decision navigation had zero page errors. Two independent final reviews found no introduced defects. Hosted GitHub CI and the full SEO production build were not run locally; automatic preview build reports OK. One pre-existing x1000 warning refers to historical live-routing failures and requires production deployment/binding verification, not more content edits. Publication/GSC outcomes, protected strategic editorial rewrites and consent-gated direct Gallery excerpts remain open and outside this phase.

## Public Content Remediation (2026-10)

- [x] Claim-integrity hygiene: removed four retired definitions and canonicalized AI answer citations; four worker 301 contracts and live preview fallback/target reads passed, two synchronization runs compared 708 files with zero second-run changes, 1263 tests and content/SEO audits passed. Worksheet engine and both llms.txt files unchanged. Existing x1000 production-routing warning remains outside scope; no publication performed.
- [x] Step 1: 17 strategic blog articles rewritten with page-specific source material (`scripts/seo/strategic-boilerplate-rewrites.mjs`); max containment 0.942 -> 0.135, blog near-duplicates 17 -> 0, all still indexable with self canonicals. Gate `seo:audit-uniqueness-gate` in `content:audit` + `strategic-boilerplate-rewrites.test.mjs`. Sync deterministic, 1160 tests and all SEO/content audits passed.
- [x] Step 2: naturalize citable section headings, remove RAG-like meta text, diversify repeated FAQs (guarded by `citable-naturalization.test.mjs`).
- [x] Step 3: Martha filter: 12 school-only articles 301-merged (sitemap 252 -> 240), retired-link rewriter in sync, Martha audit hard-fails school signals in indexable blog title/H1/meta.
- [x] Step 4: root pSEO pages enrichment (Gallery examples, CTA, common B1 errors).
- [ ] Publication + GSC "Validate fix" (requires publish).

## Pillar 4: Model-agnostic gateway and extensible formats
- [x] Stage 4.1: `_shared/aiGateway.ts` (semantic roles from the model registry, env override, one fallback role), `generate-media-exercises` migrated with an unchanged prompt, deployed; 17 gateway tests, full suite 2859/196 passed. Live AI call through the deployed function not verified (needs a teacher session).
- [ ] Stage 4.2: exercise schema registry, `roleplay` and `audio-prompt` open types, safe fallback renderer
- [ ] Stage 4.3: roleplay and audio prompt exercise components
- [ ] Stage 4.4: Pillar 4 baseline, docs and llm-context closeout

## Placement Test GTM & Conversion Transformation

- [x] Follow-up step 1/4: visible eight-section test coverage outside the iframe, including examples, skill/context separation and preview/report limitations; retained existing WebApplication and BreadcrumbList schemas. Corrected the earlier recommendation: no new FAQPage SEO markup or hidden crawler-only copy.
- [x] Follow-up step 2/4: synchronous same-origin save before native full-screen navigation, exact answer/position restore and no instruction-screen flash; local-only session, existing TTL and scoring unchanged. Forty focused tests and real desktop/mobile typed-answer -> new tab -> reload flows passed without RPC/AI calls or page errors; blocked storage keeps the preview open with an error. Existing 4px horizontal overflow on the standalone 390px test remains outside this handoff scope; publication is separate.
- [x] Follow-up step 3/4: purpose-based comparison with EF SET, Cambridge Test your English and the Duolingo English Test (official sources, checked December 2026, no prices or rankings), a matching FAQ entry, and a new link from `/tools/cefr-level-test` to `/placement-test`; both snapshots re-rendered. Mobile shows stacked rows without sideways scrolling.
- [x] Follow-up step 4/4: 3041 Vitest cases across 218 files and 67 explicit-config Deno service/HTTP cases passed; SEO/content, sitemap, snapshot/head, JSON-LD, duplicate-metadata and edge-routing audits passed. Two generated synchronization runs compared 697 files with zero second-run changes. Real desktop 1450px/mobile 390px preview -> full-screen -> reload -> all eight sections (67 adaptive questions) -> local result -> reload -> confirmed reset passed, as did report tabs, blocked-storage navigation and no-JavaScript section/comparison/schema/canonical/link checks. Fixed and reproduced-before/passed-after tested the reset's stale adaptive question anchor, which otherwise returned to section 8 with empty answers. No placement writes or AI requests occurred; the shared page shell performed two subscription-status reads per browser run. The broken optional canvas dependency was temporarily quarantined for full-suite execution and restored; Deno-created nested dependencies were moved out before source scanning. Automatic build OK. Existing historical live-routing audit warning and standalone 390px overflow are outside this scope; fresh invited email delivery, recordings, authenticated account claims, production publication and GSC ranking/indexation outcomes were not certified by this local preview closeout.

- [x] Phase 1/4: unify public/anonymous landing and marketing copy from "Welcome Test" to "Placement Test" (`FeatureNavPills`, `UnlockFeaturesTicker`, `OneMinutePrepProofSection`, `OneMinutePrepHeroProofSwitcher`, `EcosystemSection`, `HomePostGeneratorNarrative`, `publicFeatureWorkflow`, `oneMinutePrepWorkflowProof`, `anonFeaturesShowcase`, `faqItems`), keeping logged-in teacher workspace and DB internals unchanged.
- [x] Phase 2.1/4: `/placement-test` route and Split Hero (`QuickSendPlacementForm` with WhatsApp share + interactive `PlacementQuestionSlider` backed by 6 authentic Bank 1/2 questions).
- [x] Phase 2.2/4: added fictional diagnostic report tabs (six skill results, illustrative AI analysis, three lesson ideas and four-phase path), scoped multiple-choice format comparison, eight tutor-facing FAQs and return-to-send/account CTAs. Corrected automatic-plan delivery wording; no learner queries or AI calls in the example. Thirteen focused tests and automatic build passed; desktop 1450px/mobile 390px tabs, FAQ and return-to-send flow passed without page errors, writes or page overflow. SEO registry/schema/resources remain Phase 3; full invitation delivery regression remains Phase 4.
- [x] Phase 3/4: `/placement-test` registered in the prerender manifest, content registry, sitemap (+ edge payload), knowledge graph and `llms*.txt`; `WebApplication` + `BreadcrumbList` JSON-LD (no FAQPage markup); title/description within length limits; feature page retitled to the in-account workflow to avoid cannibalization; landing/footer/hub links point to `/placement-test`; public pages, generators and static references renamed from Welcome Test to Placement Test with the question count unified to 65-72 (alias kept once for AI resources). 88/88 snapshots re-rendered, `seo:sync-generated` repeatable, `seo:audit` and `content:audit` pass.
- [x] Phase 4/4: full regression (3002 Vitest, 61 Deno for `public-placement-report`, `seo:audit`, `content:audit`, snapshot/JSON-LD/duplicate-meta/edge-routing checks, sync run twice with identical output). Real no-account invite sent from `/placement-test` in the preview (row stored with a 7-day expiry, confirmation accepted by the email provider, `invite_get` returns the student, the invite link opens the test start); desktop 1280px and mobile 390px without page errors or overflow. Corrected the public question count from 65-72 to 63-72 (every student gets 63, adaptive blocks reach the full bank of 72), guarded by `placementTestSeo.test.ts`. Not verified: inbox delivery, a full student completion from this invite, and the published site.
- [x] Hero preview replaced: the right column frames the real `/welcome-test/demo?embed=1` test (starts on the questions, browser-only) instead of the 6-slide `PlacementQuestionSlider`; the send card has a "Try full test as student" button.
- [ ] Publication of the placement changes to edooqoo.com (requires publish).
