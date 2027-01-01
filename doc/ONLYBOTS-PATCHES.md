# Onlybots patch queue

The maintained queue is `patches/onlybots`, a linear series over
`upstream/master` (`paperclipai/paperclip`). `origin` is `zannis/paperclip`.
`deploy/onlybots` remains the existing deployment branch. This workflow does not
change it, push anything, restart Paperclip, or touch its databases.

## Scope and initial reconstruction

The operator selected **patches already used by deploy/onlybots, plus completed
fixes**. The September 16, 2026 source snapshot is
`7817676bf9523188905b48fe679990f838bb7488`, based on upstream
`13368c518303e886a5c9445fbc69afcbdf0a9228`. The first update targets upstream
`4577d1002994690ccfba6f58e2142364f3bc5715`.

The deployed baseline `196f62809` combined 78 files. It was reconstructed as
13 topic commits, followed by the nine later deployed non-merge commits.
The reconstructed tree was compared with the source deployment commit and was
identical before rebasing. The two deployment merges introduced no additional
tree changes beyond the replayed commits. Original branch tips remain intact.

Local recovery references:

- `backup/onlybots-before-consolidation-20260916`: original deployment snapshot.
- `backup/onlybots-reconstructed-20260916`: equivalent tree with linear history.

## Retained patches

| Topic | Source / disposition |
| --- | --- |
| Fork review CI guard | Deployed baseline; keep upstream-owned automation scoped to upstream |
| RTK Docker integration | Deployed baseline; upstream PR #12349 closed without merge |
| Bundled git-install packaging | Deployed preparation of server/UI, catalogs and workspace dependencies |
| Claude SDK plugin loading | Deployed ACPX patches and their lockfile hashes. Since December 16, 2026 the plugin hunks (`ACPX_CLAUDE_PLUGIN_DIRS` → `claudeCode.options.plugins`) sit on upstream's `patches/acpx@0.22.0.patch`; the 0.12.0 and 0.13.1 patches are gone |
| Codex MCP HTTP headers | Deployed baseline. Upstream now writes `http_headers` itself, so only the rtk half remains: `AGENTS.md` and `RTK.md` are copied into managed Codex homes and kept out of the sandbox sync allowlist |
| Process exit diagnostics | Deployed baseline: a process adapter failure names its exit cause. The startup probe of `PAPERCLIP_API_URL` that shipped with it was retired on December 25, 2026: it made an HTTP request at boot, which upstream's maintenance and warm-standby boots must not do, and upstream points the runner at the local listener itself. Upstream PR #12886 was closed |
| Zombie-aware liveness | Deployed supervisor/restart changes plus later recovery/watchdog corrections |
| Infrastructure termination recovery | Retired December 25, 2026: upstream continues interrupted runs under its own restart bound |
| Suppressed workspace policy diagnostics | Deployed baseline; upstream PR #12028 closed without merge |
| Project inference | Deployed implementation; upstream PR #12575 closed without merge |
| No-active-run HTTP 204 | Retired December 25, 2026: upstream's chat bootstrap parity requires 200 with a `null` body; upstream PR #12027 remains open |
| OpenAPI authorization annotations | Deployed baseline; upstream PR #12720 remains open |
| Serialized mock imports | Deployed test corrections; upstream PR #12522 remains open |
| Recovery fixtures and CI adaptations | Later deployment fixes retained in order |
| Watchdog recovery audit | Deployed `fe297dbbc`; preserve its tested authority boundaries. Its comment-only grant refused the run's own recovery once the restored owner checked the leaf out; `025a952b1` attributes that one transition and adds a deterministic comparator test |
| Internal operation surfaces | Fork PR #3 merged into deployment, including its test import fix |
| Remote MCP header policy | Fork PR #5 merged into deployment, plus reconnect deduplication |
| TypeSafe connection | Fork PR #7 replayed onto the queue (19 topic commits); upstream PR paperclipai/paperclip#13713 open |
| Transient upstream turn failures | Ported from onlybots `bin/patch-paperclip-529-recovery.sh` as source: acpx turn failures matching the 529/429/503 shape classify as `acpx_transient_upstream`, join the transient continuation set with a budget of 6, and read as the `transient_upstream` family. Not upstream |
| Lockfile sync | Retired October 3, 2026: upstream `ffe5e9e2a` ships a lockfile in sync with its overrides |
| Lane task primitives | Conditional issue PATCH (`expected` preconditions on revision, status, assignee and description hash; atomic status and comment; no self-wake on a conditional park) and a durable idempotency key registry (retain, void, delete tombstones) with board lookup and void routes. Migrations 0611–0612 (renumbered at each rebase). For flow's lane-task reuse. Fork-only, not proposed upstream |
| Grouped lane children | Create-only, board-only `groupedChild` issue flag (migration 0613, renumbered at each rebase). A grouped child's completion never wakes its parent (`issue_children_completed`, including native completions), it never relays a stop comment, it is not counted as the parent's open child (including by recovery), and parent subtree holds (cancel, pause, restore) skip it and its descendants. It is also left out of the parent's chat: no completion report, open-subtask note, run state or panel group. For flow's lane tasks. Fork-only, not proposed upstream |
| Fork image publishing | `docker.yml` also triggers on pushes to `patches/onlybots`; only `zannis/paperclip` builds that ref, publishing the multi-arch (amd64, arm64) production image as `ghcr.io/zannis/paperclip:sha-<short>` with upstream's OCI and schema labels. The full-SHA tag and standard-image attestation stay upstream-master-only; upstream has retired the cloud image build. The queue branch also writes `buildcache-<arch>`, and the two large provider-pack layers carry fixed parent-directory timestamps, so a source-only commit reuses the tool, dependency and provider layers. Fork-only, not proposed upstream |
| Anthropic SDK refresh | Retired October 16, 2026: upstream `v2026.1012.0` overrides `claude-agent-sdk` to 0.3.286, past the patch's 0.3.283 |
| Lockfile in queue PRs | `pr-trusted.yml`'s "Block manual lockfile edits" skips PRs into `patches/onlybots`: upstream's lockfile refresh runs on `master` only, so a queue PR that changes dependencies carries its own `pnpm-lock.yaml` instead of a direct sync commit after merge. `pr.yml` calls the fork's own `pr-trusted.yml`, not upstream's `master` copy, so this and every other queue change to the checks takes effect. |
| npm overrides for provider runtimes | The published CLI package carries every nested pnpm override as an npm `overrides` entry: the managed install is an npm install, so without them claude-agent-acp resolved its own declared `claude-agent-sdk` and codex-acp its own Codex range. npm refuses an override keyed on a direct dependency unless it is pinned to the override's exact version, so codex-local pins codex-acp `1.6.2`, claude-local pins claude-agent-acp `0.73.0`, and the generator refuses a mismatch. pnpm's `-` removal override has no npm equivalent and is left out. The git installer writes those overrides into the staged payload's own `package.json` before `npm install`, since npm honours overrides only from the root project. The claude-agent-acp 0.81.2 pin was retired on December 25, 2026: upstream's 0.73.0 with its SDK override is the combination upstream qualifies. |
| Kubernetes stop-and-keep leases | Provider half of fork PR #25: `reuseLease`, a Sandbox-owned `workspaceStorage` PVC for `/workspace` (sandbox-cr only) and `onEnvironmentStopLease`, driven by upstream's stop-and-retain lifecycle. The agent runtime lab's native path depends on it. Fork-only |
| Read-only synced folders | A run on a kept sandbox replaces the previous run's synced assets. Skill folders keep read-only modes, and only root can empty those with a plain `rm -rf`, so a non-root sandbox failed its second run. The default asset path and both Codex home paths make the old folders writable first. Not proposed upstream yet |
| Just-parked tasks | Upstream commits a task's `blocked` status before the activity entry that says who set it, and its assigned-work sweep could reopen the task in that gap because the parking run was still live. A block younger than five seconds is now judged again later. Not proposed upstream yet |
| Commit trailers left to repository conventions | The bundled `paperclip` skill no longer tells agents they MUST add `Co-Authored-By: Paperclip`; it defers to the repository's and operator's commit conventions. Deployments that forbid generated-by trailers refused every agent commit that obeyed it. The bullet is rewritten in place, not removed, so the capability inventory's line-numbered heading ids stay valid. The frozen `skills-releases/paperclip/*` snapshots are left as they are: they are seeded per company and checked against that snapshot at startup. Fork-only |
| Removed connections and session-only MCP servers | `PATCH /tool-connections/:id` refuses to bring an archived connection back (409 `connection_archived`): removal revoked its grants, so it came back active but unusable. Reconnect restores the grant. Catalog discovery also tries the session handshake after a `404`, which the VictoriaMetrics and VictoriaLogs MCP servers return for a missing session, so connecting and reconnecting them works. Not proposed upstream yet |

## Completed fixes and exclusions

GitHub PR states were checked September 16, 2026. Upstream PRs #12137 (tini),
#12596 (provider-exit polling) and #12646 (indeterminate runner results) are
merged and arrive through upstream; they are not replayed as duplicate patches.
Both merged fork PRs targeting deployment (#3 and #5) are already retained.

`fix/mcp-remote-headers` has a patch-equivalent deployed commit and is not added
again. A different SHA alone is not evidence of missing functionality.

The separate watchdog takeover branch (fork PR #4, still open), protected-agent
permission feature branch, unmerged experiments, historical backups, and extra
open-PR revisions not already deployed are excluded from this first queue.
An open PR is not evidence that a fix is incomplete, but neither is a branch
name evidence that it is complete: admit additional revisions after reviewing
their diff, dependencies and passing checks. This is not a claim that every
open branch has been semantically audited or superseded.

The first rebase preserves upstream's default-isolated-workspace helper alongside
the fork's suppressed-policy diagnostic helper. The test suite's new upstream
module-graph hoisting supersedes the old mock-import location in
`issue-agent-mutation-ownership-routes.test.ts`; a follow-up compatibility commit
serializes the imports at their new location, preserving the deployed safety
guard. Both workspace helper imports
are retained in heartbeat. ACPX lockfile changes replay over upstream's refreshed
lockfile; do not replace it with the old deployed file wholesale.

## Initial validation status (September 16, 2026)

This is a **local review candidate, not a verified deployment release**. No
remote branch or running deployment was changed. The initial queue bootstrap
is not a successful `verify`/`promote` cycle.

- Before rebasing, the reconstructed deployment tree matched the source exactly.
- Frozen offline dependency installation passed (lifecycle scripts disabled).
- Five sync-helper fixture tests and Bash syntax validation passed.
- The first 13-file focused run passed 729 of 730 tests. Its mock-import safety
  failure was fixed in the new hoisted setup; both affected files then passed
  all 128 tests. Thus every test in that original selection has a passing result
  across those runs; this is not a claim of a single green full-suite run.
- An additional eight-file selection covering recovery, zombie liveness,
  workspace policy and project inference passed all 391 tests.
- The direct server TypeScript check and UI build passed.
- Full `pnpm build` and `pnpm -r typecheck` were attempted and stopped because
  `cargo` was not on the build PATH. Filtering out the runner is not enough: the server
  build invokes it transitively.
- `pnpm test:run` was started, then explicitly stopped before completion once
  the build prerequisite blocker was established. No full-suite pass is claimed.

Make the required Rust toolchain available on PATH and rerun the full build, recursive
typechecks and test runner before treating this first queue as deployable.

On this host, the matching Rust/Cargo 1.97.1 toolchain is already installed.
For build commands, use:

```sh
export PATH="/home/zannis/.rustup/toolchains/1.97.1-aarch64-unknown-linux-gnu/bin:$PATH"
```

## Validation status (September 20, 2026)

Two serialized server suites failed on the published queue and on `fe297dbbc`
alone: `issue-watchdogs-routes` (12 tests, a race the warm test process loses)
and `permissions-upgrade-boundary-routes` (a mock missing an export the retained
patch imports). Both pass after `025a952b1`. On this queue tip: `pnpm -r
typecheck` and `pnpm build` pass; the patch's seven watchdog, issue and
interaction suites pass (491 tests); the full runner is left to fork CI.

## Upstream update (September 24, 2026)

The queue moved from upstream `4577d1002` to `4b8ec588f` (117 upstream
commits). The old queue tip `735945c29` is anchored at
`refs/onlybots-backups/pre-rebase-20260923`. 37 of 48 patches replayed
unchanged. These resolutions need review:

- **Claude SDK plugin loading.** Upstream #13651 changed `patches/acpx@0.13.1.patch`.
  The patch was rebuilt from the pristine 0.13.1 package: upstream's hunks, then
  the plugin hunks. Both acpx patches apply to their pristine packages. Only the
  two acpx hashes changed in that commit's lockfile.
- **Remote MCP header policy.** Upstream #13758 retired the Composio broker.
  Discovery and execution keep the shared `buildRemoteHeaders` policy without
  the Composio session and retry branches.
- **TypeSafe connection.** The health check and install early return no longer
  reference Composio. The install early return keys on TypeSafe alone.
- **Chat-run connector restriction.** Upstream #13828 limits the restricted
  chat-run block to `agentmail_` tools so Slack-origin runs can use governed
  connector tools. The TypeSafe commit had widened the block to every connector.
  Upstream's line is kept, so a restricted chat run can call TypeSafe under tool
  governance.
- **Watchdog recovery audit, internal operation surfaces.** Both sides were
  kept: the Slack conversation resume and the `afterInsert` hook, and the idle
  Slack condition inside `surfaceIssueCondition`.

On the rebased tip, with Node 26 and pnpm 9.15.4: the frozen install, `pnpm -r
typecheck` and `pnpm build` (including the Rust runner) pass. The 79 test files
that the queue touches pass: 77 files and 2670 tests, with 2 files and 12 tests
skipped. The serialized server suite was not run.

## Upstream update (October 3, 2026)

The queue moved from upstream `4b8ec588f` to `ffe5e9e2a` (210 upstream
commits). The old queue tip `faf1c8216` is anchored at
`refs/onlybots-backups/sync/onlybots-20261003`. 42 of 72 patches replayed
unchanged; one was retired. These resolutions need review:

- **Migration renumbering.** Upstream added 0284–0294. The lane task primitives
  and grouped children migrations moved from 0284–0286 to 0295–0297. Their SQL
  is byte-identical: the migrator identifies applied migrations by content hash,
  so a database that already ran the old numbers treats them as applied, and
  upstream's new migrations still run. Each snapshot is upstream's latest
  snapshot plus the original patch's snapshot delta. Upstream's new migrations
  touch none of these columns.
- **Lockfile sync** is retired: upstream's lockfile now matches its overrides.
- **Codex MCP HTTP headers.** Upstream writes `http_headers` and asserts it. The
  patch keeps only the rtk `AGENTS.md`/`RTK.md` seeding and its tests, and its
  commit is renamed accordingly.
- **Anthropic SDK refresh.** Upstream moved `@anthropic-ai/sdk` to 0.129.0, past
  the patch's 0.128.0; that half is dropped. The `claude-agent-sdk` 0.3.283
  override, pins and digests remain, and the commit is renamed.
- **Claude SDK plugin loading.** Upstream changed `patches/acpx@0.13.1.patch`
  again. It was rebuilt from the pristine package: upstream's hunks, then the
  plugin hunks. Both acpx patches apply to their pristine packages; only the
  two acpx hashes changed in the lockfile.
- **Project inference.** Upstream resolves the create assignment project with
  `resolveCreateAssignmentProjectId`. The inferred project is passed into it
  (inference runs only when no project, parent or workspace is given).
- **Reconnect credential dedupe.** Upstream moved the reconnect loop into a
  transaction and matches refs by config path only, which still duplicates the
  Authorization header. The header-key match is reapplied there.
- **Idempotency key registry.** Upstream's new `assertCanReuseIssue` guard runs
  on the registry path before a retain update.
- **Conditional updates.** The atomic conditional comment passes upstream's
  `mirrorToSlack` for board users, like upstream's other comment paths.
- **Grouped children.** Upstream removed delegation mention forwarding, so the
  grouped-child guard there and its test scenarios are gone.
- **Fork image publishing.** Upstream retired the cloud image job; its skip
  condition is gone.
- **TypeSafe connection.** Upstream's catalog generator requires a permission
  review for every tool method; `tool-method-permission-reviews.json` gains a
  TypeSafe entry (no key-permission helper text). Store counts move to 60.

On the rebased tip, with Node 26.5.0 and pnpm 9.15.4: `git diff --check`, the
frozen install, `pnpm build` (including the Rust runner) and `pnpm -r
typecheck` pass. `pnpm test:run`: 15267 passed, 61 failed, 101 skipped. All 61
failures are in `workspace-runtime` and `execution-workspaces-service` and are
local to the build machine: its global git config signs commits without a
reachable gpg, and its global ignore file ignores `.worktrees/`. With both
neutralised, those files pass except two that compare `/private/var` with
`/var` (macOS). The serialized server suite was not run.

## Upstream update (October 16, 2026)

The queue moved from upstream `ffe5e9e2a` to the release tag `v2026.1012.0`
(`bba6a45f0`, 56 upstream commits; two of them, the release notes and a CI
lane change, are on the release branch only). The old queue tip `526f46680` is
anchored at `refs/onlybots-backups/sync/onlybots-20261016`. 74 of 75 patches
remain; one was dropped. These resolutions need review:

- **Migration renumbering.** Upstream added 0295–0305. The lane task primitives
  and grouped children migrations moved from 0295–0297 to 0306–0308 with
  byte-identical SQL, so a database that ran the old numbers treats them as
  applied by content hash. Each snapshot is upstream's latest snapshot plus the
  original patch's snapshot delta; journal `when` values continue upstream's.
  Upstream's new migrations touch none of these columns or tables.
- **Anthropic SDK refresh** is retired: upstream overrides `claude-agent-sdk` to
  0.3.286. Its code changes resolve to upstream's; its lockfile sync commit is
  dropped.
- **Claude ACP pin.** claude-agent-acp stays 0.81.2 with its command digest
  and 0.3.280 declaration; the SDK override takes upstream's 0.3.286 and the
  Codex override upstream's 0.160.0. The lockfile was regenerated for both ACP
  pins.
- **Claude subscription refresh.** Upstream's credential freshness check runs
  before the queue's refreshable-document check.
- **Additive conflicts** (UI client 204 test, TypeSafe catalog test, CLI
  command imports) keep both sides.

On the rebased tip, with Node 26.5.0 and pnpm 9.15.4: `git diff --check`, the
frozen install, `pnpm build` (including the Rust runner), `pnpm -r typecheck`
and `check:migrations` pass, as do the targeted suites for every resolved
conflict (UI client, app definitions, acpx drivers, native backend, issue
revision, idempotency registry, grouped children, watchdogs, process recovery,
tool access, AI connections, the npm override and acpx packaging scripts, and
the runner's provider backend tests). The full `pnpm test:run` and the
serialized server suite were not run.

## Upstream update (November 6, 2026)

The queue moved from upstream `v2026.1012.0` to the release tag `v2026.1023.0`
(`1b4c803816`, 200 upstream commits; master was deliberately not used). The old
queue tip `46ce2ee4e4` is anchored at `refs/onlybots-backups/sync/onlybots-20261106`.
These resolutions need review:

- **Claude subscription credentials are retired.** PRs #20, #22 and #29 are
  dropped in favour of upstream's setup-token flow: the stored credential is the
  bare token and reaches the run through `CLAUDE_CODE_OAUTH_TOKEN`. A connection
  saved under those patches stores a credential document, which that delivery
  cannot use, so it must be reconnected once. The host runner gate (#21) stays.
- **Migration renumbering.** Upstream added 0306–0333. The lane task primitives
  and grouped children migrations moved from 0306–0308 to 0334–0336 with
  byte-identical SQL, snapshots rebuilt as before.
- **Heartbeat split.** Upstream moved most of `heartbeat.ts` into
  `services/heartbeat/`. Zombie-aware liveness moved to `recovery.ts`, the
  transient family to `retries.ts`, the grouped-child blocker filter to
  `queue.ts` and `run-lifecycle.ts`, the sandbox reclaim sweeps to `recovery.ts`,
  self-close teardown to `run-control.ts`, resume-failure retry to
  `run-completion.ts`.
- **Acpx patch attestation.** Upstream hashes `patches/acpx@0.13.1.patch` in the
  Cursor, Pi and Copilot profiles. Their proofs ran on upstream's patch, so they
  are not re-hashed. `packages/paperclip-runner/onlybots-acpx-patch.json` records
  the qualified and queue hashes; update it when the acpx patch is rebuilt.
- **Claude ACP pin.** Upstream moved pins to `acpx-profiles.json`; 0.81.2 and its
  digest live there and in the generated profiles. The historical provider-pack
  fixture keeps its captured 0.73.0.
- **Project inference.** A project the agent cannot read is no longer inferred,
  matching upstream's `project:read` check on explicit selection. Upstream parents
  an agent's task under its run's issue, so only a parent the agent named counts
  as an explicit choice, and an implied parent's project wins.
- **Host gate.** The Test route guard moved with `testManagedEnvironment` to
  `agent-environment-test.ts`.
- **Sandbox teardown.** Upstream's `destroyScopedReusableSandboxLease` replaces
  the patch's inline claims; it also drops stop state and honours a resume claim.
- **Stateless MCP.** Upstream no longer replays a call after an OAuth refresh, so
  the retry is explicit for stateless servers too.

## Upstream update (November 10, 2026)

The queue moved from upstream `v2026.1023.0` to the release tag `v2026.1106.0`
(`d69631b01b`, 515 upstream commits). The old queue tip `6c9fe00f92` is
anchored at `refs/onlybots-backups/sync/onlybots-20261110`. All 81 patches
remain. These resolutions need review:

- **Migration renumbering.** Upstream added 0334–0374. The lane task primitives
  and grouped children migrations moved from 0334–0336 to 0375–0377 with
  byte-identical SQL, snapshots rebuilt as before.
- **Tool access split.** Upstream split `tool-access.ts` into
  `services/tool-access/`. The remote MCP header policy, the TypeSafe health
  check and the MCP 2026-07-28 stateless probe now live in
  `catalog/discovery.ts`, `catalog/health.ts`, `catalog/failures.ts`,
  `catalog/publication.ts` and `connection-methods.ts`. The TypeSafe identity
  helpers live in `typesafe-api.ts`, and its connector declares a
  `connectors.typesafe.resolve` timing phase.
- **Claude ACP pin.** Upstream bundles claude-agent-acp in the server package at
  0.73.0; the server now pins 0.81.2 like the runner, and the packaging
  fixtures use 0.81.2.
- **Heartbeat split.** The host gate's AI-connection catch moved to
  `heartbeat/execution-configuration.ts`. The idle-retained lease check moved
  into `hasPendingRunCleanup` in `execution-blocker.ts`, and the chat retry
  guard into `chat-channels/failed-run-retry.ts`. A cancelled native run keeps
  upstream's workspace preservation before the closed-issue destroy.
- **Project derivation.** Upstream no longer derives an issue's project from its
  execution workspace on update, so the watchdog test's control case is gone.
- **Serialized imports.** Upstream's new route tests resolved
  `vi.importActual` concurrently; they now await one at a time.
- **Storybook catalog.** The TypeSafe stories moved to `connection-setup/` with
  a meta ID and `parameters.paperclip` metadata.

On the rebased tip, with Node 26.5.0 and pnpm 9.15.4: the frozen install,
`pnpm -r typecheck` and `pnpm build` (including the Rust runner) pass, as do the
targeted suites for every resolved conflict (37 files, 2302 tests), the
runner and adapter projects, and the packaging script tests. The full
`pnpm test:run` and the serialized server suite were not run.

## Upstream update (December 16, 2026)

The queue moved from upstream `v2026.1106.0` to `master` at `49db1aba21`
(4324 upstream commits; it contains the release tag `v2026.1214.0`). The
procedure above targets `upstream/master`, and releases are now tagged on
`master`, so no release branch was skipped. The old queue tip `05be0e7e85` is
anchored at the local branch `backup/onlybots-before-rebase-20261216`. The two
fork commits merged after it (#34, the musl ignore-list order, and #35, the
BuildKit mirror) were replayed on top. Of 86 commits, 81 remain: four are
retired and one is held out. These resolutions need review:

- **Retired.** The sandbox setup env patch (#27): upstream `1a9ef40aa4`
  (#25479) gives remote setup commands only the run's own environment plus an
  allowlist of server settings. The stateless MCP patch (#31): upstream
  `267983356c` (#21140) negotiates 2026-07-28 with `server/discover`, saves the
  version on the connection and handles `input_required` and -32602. The
  queue's acpx patch record: upstream `abc270ee4c` (#18325) no longer binds the
  acpx patch hash into the Cursor, Pi and Copilot profiles, and `ff8ec41e6a`
  (#20770) removed the attested 0.13.1 patch. The watchdog import test
  (`730cbcaac7`) touched only a suite upstream deleted in `4553c2396b`.
- **Held out: warm sandbox reclaim (#25).** Upstream built its own warm
  sandbox expiry (`warm-sandbox-expiry.ts`, `sandbox-stop-and-retain.ts`):
  stop-and-retain after the warm window, resumed by the next run. #25's
  stopped-lease lifecycle, Kubernetes kept-PVC suspend and self-close destroy
  overlap it in 35 conflicts. Porting it onto upstream's lifecycle, or retiring
  it, is a decision; the candidate does not carry it.
- **Claude SDK plugin loading.** Upstream moved ACPX to 0.22.0 and removed the
  0.12.0 and 0.13.1 patches. The plugin hunks were rebuilt on the pristine
  0.22.0 package over upstream's 0.22.0 patch; only the acpx hash changed in the
  lockfile.
- **Claude ACP pin.** claude-agent-acp stays 0.81.2. Upstream's new 0.73.0
  patch hunks were applied to the pristine 0.81.2 package; two of them are
  already in 0.81.2. The SDK override takes upstream's 0.3.328 and the Codex
  pin upstream's 0.177.4. The command digest stays the installed 0.81.2
  entrypoint's (`ecfa6ff9…`); zod resolves to 4.6.7 under upstream's floor.
- **Migration renumbering.** Upstream added 0375–0552. The lane task primitives
  and grouped children migrations moved from 0375–0377 to 0553–0555, snapshots
  rebuilt as before. Upstream's new compatibility check refuses 0553 and 0554
  without a `paperclip:migration-compat` header. Both carry one now, and
  `client.ts` maps their pre-header hashes to the new files, so a database that
  ran them as 0375–0376 still records them as applied. 0555 is byte-identical.
- **Runtime API probe.** Upstream points the runner PRP origin at the local
  listener, so the probe no longer re-points it. The probe still validates
  `PAPERCLIP_API_URL` for spawned agents.
- **Zombie-aware liveness.** Upstream judges lost processes with an owner
  prover. Its probe for run processes now treats a zombie, and a group of only
  zombies, as gone. The zombie case in the active-run watchdog suite is gone
  with that suite.
- **Infrastructure termination recovery.** Re-applied onto upstream's recovery
  service. A pre-dispatch environment-provider failure keeps upstream's
  handling; the provider quota wait keeps its `providerQuotaRetryNotBefore` key.
- **Watchdog recovery audit.** Upstream moved the withdraw wake into
  `withdrawIssueThreadInteractionAndNotify`, which now carries the watchdog
  origin. An incomplete subtree scan is refused like a stale one. Upstream
  deleted `task-watchdogs-scheduler.test.ts`; the queue keeps its version.
- **Internal operation surfaces and grouped children.** Attention moved into
  `attention-feed-presentation.ts`; its issue summaries and blocker edges carry
  both filters there. The live-descendant count stops at grouped children in
  upstream's lateral-join form.
- **Remote MCP header policy.** The gateway's new task paths use the shared
  `readHeaderPolicy` and `normalizeCallerHeaders`; error redaction reads the
  resolved credentials. The playbook paragraphs it edited were removed
  upstream.
- **Docker.** Upstream added `gosu` calls in its Tailscale and GitHub CLI
  stages; they use `setpriv` now. The fork guard joins upstream's
  `build-and-push` condition. The fork's publish path through upstream's new
  `admit` and `macos_runner_runtime` jobs is untested.
- **Serialized imports.** Upstream's new route tests resolved
  `vi.importActual` concurrently; they now await one at a time, and the
  returned tuples are `as const`.

On the rebased tip, with Node 26.5.0 and pnpm 9.15.4: the frozen install,
`pnpm build` (including the Rust runner), `pnpm -r typecheck` and
`check:migrations` pass, and the Docker lockfile refresh leaves the tree clean.
The test files the queue touches pass apart from the restore log checks, which
need GNU `stat`. The full `pnpm test:run` and the serialized server suite were
not run.

## Upstream update (December 25, 2026)

The queue moved from `49db1aba21` to upstream `master` at `142fe05cb4` (1070
upstream commits). The December 16 candidate (`rebase/onlybots-20261216`,
never published) was the source; the published queue tip stayed `96a92c39e0`.
Of its 82 commits, 77 remain; the Kubernetes provider half of #25 and a
lockfile sync were added. A second pass on December 25 worked through the
fork's pull request checks; its changes are marked "second pass" below.

- **Retired.** The conditional-comment source-trust fix (`c78affeaab`):
  upstream `f7e9794379` (#27096) removed source trust, and with it the project
  inference test that asserted a trust stamp. The BuildKit mirror (#35):
  upstream's `docker.yml` boots BuildKit from `mirror.gcr.io` itself and no
  longer sets up a second builder.
- **Retired: infrastructure termination recovery.** Upstream continues an
  interrupted run itself (`0f3a6a867d`, `4363a3115a`, `1a96247480`) and bounds
  it to six server restarts an hour. The queue's wait-and-redispatch scheduled
  a retry past that bound, which upstream's restart-bound test refuses. The
  classification, the backoff ladder, the agent-failure fixture commit and the
  expectations #24 had rewritten for it are gone; upstream PR #12030 was closed.
- **Retired: no-active-run HTTP 204.** Upstream's chat bootstrap carries
  `activeRun: null` and its parity test requires `/active-run` to answer 200
  with the same body, so a 204 there now breaks the contract the UI reads.
  Upstream PR #12027 is still open.
- **Reduced: runtime API probe (second pass).** The startup probe is gone and
  the process exit diagnostics stay. The probe requested its own API at boot;
  upstream's `maintenance-server-routes` suite requires a disabled-heartbeat
  boot and a Cloud warm standby to make no outgoing request.
- **Reduced: gated execution-workspace fields (#28, second pass).** The
  refusal of an issue-level `environmentId` is gone: upstream accepts one again
  and judges it for storage compatibility. For an agent handing a task to
  another agent, the isolated-workspaces refusal now follows upstream's storage
  compatibility check, so that check's 409 is answered first.
- **Reduced: Claude ACP pin (#14).** The 0.81.2 pin, its ported patch, the
  command digest and the dependency bindings are gone. The pin dated from an
  install that had been upgraded by hand; the fault it fixed was the missing
  npm overrides, which stay. claude-local now pins `0.73.0` exactly so npm
  accepts the override, and the override test no longer hard-codes versions.
- **Reduced: image slimming (#33).** Upstream cleans the npm and node-gyp
  caches in the CLI layer itself; the musl ignore list stays.
- **Migration renumbering.** Upstream added 0553–0582. The lane task
  primitives and grouped children migrations moved from 0553–0555 to
  0583–0585 with byte-identical SQL, snapshots rebuilt on upstream's 0581
  snapshot, and `client.ts` maps the two pre-header hashes to the new files.
- **Watchdog recovery audit, conditional PATCH.** Upstream removed
  `sourceTrust` from comment writes; the queue's comment calls no longer pass
  it. The atomic status-and-comment path updates the row it already holds
  instead of rebinding it.
- **Grouped children.** Upstream replaced three tree walks. The pause-hold
  ancestor walks (`getActivePauseHoldGate`, `listActivePauseHeldIssueIds`) stop
  climbing at a grouped child in SQL. `openChildBlockerCondition` excludes
  grouped children, so the attention probe and the blocker walk agree. The
  single-query blocker graph and the probe ignore a grouped child's explicit
  edge to its own parent. The workspace reaper's batch tree loader
  (`readPageIssueTrees`) skips grouped children like the per-workspace one.
- **OpenAPI authorization annotations.** Upstream now publishes
  `GET /api/companies/{companyId}/invites` and the interaction `withdraw`
  route as `board_or_agent`; both left the board-only table.
- **TypeSafe.** The catalog index was extended by hand (upstream's generator
  no longer reproduces its own output without the research corpus). Connector
  resources moved from the skill asset to the run's instruction snapshot, and
  the connector test reads them there.
- **Suppressed workspace policy diagnostics.** A run that opted out of the
  project workspace now resolves its agent directory as a session anchor, so
  the warning names the agent's own workspace by run mode. The fixtures seed an
  active member for the responsible user and a git checkout for the agent
  directory, both of which upstream now requires.
- **Serialized imports.** `attachment-thumbnail.test.ts` awaits its two
  `vi.importActual` calls one at a time.
- **Docker.** Upstream moved the provider pack check into the
  `runner-provider-pack` stage; it runs under `setpriv` there. The build-time
  `gh` and `tailscale` version checks pass `HOME=/home/node`: `setpriv` keeps
  root's HOME where gosu set node's, and `gh` refused to read root's config.
- **Fork image publishing.** Upstream's image build now needs a macOS-built
  SSH runtime. Only upstream builds it: on the fork the `macos-15` job is
  skipped and the artifact download with it, so the fork image carries no
  macOS SSH runtime (`installMacRuntime` installs nothing from an empty
  directory). GitHub would not schedule the job on the fork at all on
  December 24. The two workflow tests that pin those lines accept the guard.
- **Fork image layers.** The queue branch only read the build cache, so every
  image rebuilt its tool and dependency layers. It now writes the cache too,
  which adds about 4 minutes to the arm64 build and 9 to amd64. `COPY --link`
  gives parent directories it creates the build time, so the provider-pack
  trees now hold their full target path with fixed timestamps.
- **Fork pull request checks.** `low-trust-task-privacy-routes.test.ts` mocks
  the assignment wakeup module with the queue's `issueAssignmentWakeupFires`.
  `tests/runner-e2e/workflow-security.test.ts` accepts the fork's local
  `pr-trusted.yml` call. These checks stay red on the fork: the lockfile
  policy check, on a pull request whose base is not `patches/onlybots`; and
  `scripts/ci/test-selection-inputs.test.mjs`, which upstream's drizzle-orm
  0.45.4 bump broke for upstream's pull requests too.
- **Report lock and SDK source pins.** `tests/runner-e2e/report-lock.json`
  admits one lockfile by hash, and its refresh accepts only upstream's own, so
  the queue admits its lockfile by hand. Repeat this after a rebase or any
  change to `pnpm-lock.yaml`:
  1. Review `git diff <upstream base> -- pnpm-lock.yaml`. Every package version
     it adds needs a reason.
  2. Set `inputSha256` and `outputSha256` to the committed lockfile's sha256,
     describe the review in `basis`, and commit.
  3. Run `node tests/runner-e2e/source-sdk-public-inputs.mjs $(git rev-parse HEAD) --write`
     and commit the registry. Since January 2, 2027 a source-only change needs
     none of these steps: upstream reads the source hashes from Git.
- **Second pass, smaller ports.** The npm override generator no longer reads
  the `>` of a version range (`zod@>=4.0.0 <4.6.6`) as the parent>child
  separator, which had failed the canary dry run and would have failed a git
  install. Search uses upstream's visibility condition plus the internal
  operation exclusion alone; the broader surface condition now carries a
  correlated subquery upstream's search plans forbid. The provider's
  `package.json` version matches its manifest (`0.1.0-alpha.2`). The issue
  detail golden file carries `groupedChild` and `revision`. Four upstream tests
  follow the queue: the connector runtime suite stubs the TypeSafe resolver, the
  chat reply recovery test lets `revision` move with `updatedAt`, the lost-lease
  bound follows the transient budget of 6, and the Docker layer test looks for
  `setpriv`.
- **Warm sandbox reclaim (#25): provider half restored.** The Kubernetes
  sandbox provider again carries reusable leases, the Sandbox-owned workspace
  PVC and `onEnvironmentStopLease` (scale to zero under an epoch fence, keep
  the volume); it applied unchanged, since upstream has not touched the
  provider's sources. Upstream's SDK now declares the same hook, and upstream's
  own stop-and-retain lifecycle calls it. The server half (the `stopped` lease
  status, kept-workspace leases, self-close destroy) stays out in favour of
  upstream's lifecycle.
  That server half also numbered each resume claim with the epoch the
  provider fences stops and resumes on. Upstream's server sends none, so the
  provider refused every resume of a kept lease
  (`reusable_sandbox_resume_failed` in the lab's live run). The provider now
  owns the number when the lease carries none: an acquire is epoch 0, and a
  resume claims one past the newest stop or resume stamped on the Sandbox and
  returns it in the lease metadata, which the server stores and hands back on
  the stop. A supplied epoch is fenced as before.
  The lease also recorded the run's adapter as `adapterType`, an environment
  config key that defaults to `claude_local`; Paperclip matches a lease's
  metadata against that config, so no other adapter ever reused a kept lease.
  The provider now writes `runAdapterType`.

On the rebased tip, with Node 24.15.0 and pnpm 9.15.4: `pnpm -r typecheck`
passes, and the 106 test files the queue touches pass apart from
`restore-verify-logs.test.mjs`, which needs GNU `stat`. The Kubernetes
provider typechecks and its unit tests pass apart from `file-sync.test.ts`,
which needs `/proc`. The full `pnpm
test:run` and the serialized server suite were not run.

## Upstream update (January 2, 2027)

The queue moved from `142fe05cb4` to upstream `master` at `b757c33a0b` (795
upstream commits). The old queue tip `00a72d33ca` is anchored at
`refs/onlybots-backups/sync/onlybots-20270102`. Of its 91 commits, 90 remain and
one was added.

**Is each fix still needed?** Fifteen independent fixes were reversed to
upstream's source and their own tests run against it; each fix had at least one
test fail. The liveness fixes were also read against upstream, because their
behaviour needs Linux. Upstream `48379b5adb` (#28216) fixes read-only folders
only in the SSH runtime's scratch cleanup, not in the two paths the queue covers.

- **Retired.** The Claude Agent SDK bump (#13), which had held only its own
  table row since October. Ten OpenAPI board-only entries upstream now lists.
  The fork's own map of pre-header migration hashes: upstream added
  `PUBLISHED_MIGRATION_HASHES`, which now holds the two fork hashes. The SDK
  source pins: upstream `9d38b2167f` reads source hashes from Git, so only the
  build inputs stay pinned.
- **Migration renumbering.** Upstream added 0583–0610. The lane task primitives
  and grouped children migrations moved from 0583–0585 to 0611–0613 with
  byte-identical SQL, snapshots rebuilt on upstream's 0610 snapshot.
- **Grouped children.** Upstream now builds the blocked inbox's blocker graph in
  memory; `indexBlockerGraphAdjacency` skips grouped children, and the loaders
  select the flag. The paged read of finished blockers ignores a grouped child's
  edge to its parent. Upstream's new chat hand-offs report a finished subtask in
  the chat that started its parent; a separate commit keeps grouped children out.
- **Internal operation surfaces.** Search passes the exclusion through
  upstream's new candidate options; upstream's CTEs apply visibility themselves.
  `unreadInboxIssueIds` has never carried the exclusion.
- **Watchdog recovery audit, host runner gate, TypeSafe.** Both sides were kept.
  The store count is 338.
- **Serialized imports.** Two route tests upstream changed await their
  `vi.importActual` calls one at a time.

## Queue CI repair (October 5, 2026)

The October 3 tip failed six pull request checks that the pre-rebase queue
(`faf1c8216`) passed. Each failure was an upstream change in
`4b8ec588f..ffe5e9e2a` meeting a retained patch:

- **Runner settlement tests** (Claude ACP pin). Upstream's new acpx settlement
  tests describe claude-agent-acp 0.73.0 with SDK 0.3.280; they now use the
  pinned 0.81.2 / 0.3.283 profile and its digest.
- **TypeSafe connection.** Upstream merged connector setup into one screen, so
  the test asserts the data notice under the key field, not its absence from a
  separate access step.
- **Infrastructure termination recovery.** Upstream escalates an issue whose
  run spent its transient retry budget, testing it through server shutdowns.
  The queue answers an infrastructure termination with a system-owned wait and
  one delayed re-dispatch, so the in_progress and todo cases fail on an adapter
  exit, and the restart case asserts the infrastructure wait.
- **Watchdog recovery audit.** Upstream removed mention dispatch; the
  update-route summary test's control is a plain board comment.
- **Bundled git-install packaging.** Release verification restages every public
  package at one unified version; a package staged at a version other than its
  own manifest's now packs its workspace dependencies at that version, which
  fixes the clean public install in Canary Dry Run.

## Routine upstream update

Start with a clean worktree and a local `patches/onlybots` matching the published
remote queue, if that remote branch exists. New fixes should be separate topic
commits with their tests and a source PR reference. Avoid merging upstream into
the queue; rebase the entire queue in an isolated candidate instead.

Use the repository's supported Node/pnpm versions and install the Rust toolchain
pinned in `packages/paperclip-runner/rust-toolchain.toml`. Full verification builds the native
runner as well as the JavaScript packages.

```sh
bash scripts/onlybots-sync.sh prepare /path/to/new-worktree sync/onlybots-20260917
cd /path/to/new-worktree
bash scripts/onlybots-sync.sh report
bash scripts/onlybots-sync.sh verify
bash scripts/onlybots-sync.sh promote
```

Before `promote`, ensure `patches/onlybots` is not checked out in another
worktree. In that other clean worktree, `git switch --detach` releases the branch
without changing its tip or files. Run `promote` from the candidate worktree.

`prepare` pins source, old base and new upstream SHAs under
`refs/onlybots-sync/<candidate>/`, and anchors the old queue under
`refs/onlybots-backups/<candidate>`. It stops on divergent local/remote queues,
existing destinations or non-linear patch history. It enables Git rerere for
the rebase without automatically staging remembered resolutions.

If rebase conflicts occur, inspect each one, preserve the patch's behavior and
upstream's new behavior, stage only resolved files, then use:

```sh
git -c rerere.enabled=true -c rerere.autoupdate=false rebase --continue
```

After each update, review `report`. Retire a patch only when upstream has its
behavior and regression coverage. Git's patch-ID matching cannot reliably
recognize a rewritten or squashed upstream implementation. Keep dependencies in
order and update this inventory when a patch is admitted, replaced or retired.

`verify` runs a frozen install, the full build, recursive typechecks and the
repository test runner. It records the exact successful commit, requires a clean
tree and refuses success if HEAD changes while checking. `promote` only advances
the local queue, checks that the queue has not changed since preparation, and
refuses to update a queue branch checked out in another worktree. Edits or
commits after verification require another verification run.

## Publishing and deployment

Review the candidate and its check results before publishing. For the first
publication, use `git push -u origin patches/onlybots`. For later rebases, record
the reviewed remote SHA and use an explicit lease:

```sh
git push --force-with-lease=refs/heads/patches/onlybots:OLD_REMOTE_SHA origin patches/onlybots
```

Replace `OLD_REMOTE_SHA` with the full SHA you reviewed. A rejected lease means
another writer updated the queue; fetch and reconcile, never overwrite it with
an unconditional force push. Feature branches remain independent for upstream
PRs; agents should not base long-lived work on the rewritable queue.

Deploy an immutable tested tag or image digest. Preserve the previous deployed
artifact for rollback. The sync helper intentionally has no deployment command.
Changing the deployed application may apply database migrations; reverting an
application tag is not a database rollback procedure.

Automation may run `prepare` and `verify` periodically and report the candidate
and conflicts. Promotion, remote publication and deployment remain explicit
steps. Unchanged upstream should not trigger another build/deploy cycle.
